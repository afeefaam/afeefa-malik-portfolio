import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { cn } from '../../../lib/cn'
import { scrollToSection } from '../../../lib/scrollToSection'
import frameBefore from '../../../assets/images/ctc/wt-frame-before.webp'
import frameAfter from '../../../assets/images/ctc/wt-frame-after.webp'
import curtainClosing from '../../../assets/images/ctc/wt-curtain-closing.webp'
import curtainClosed from '../../../assets/images/ctc/wt-curtain-closed.webp'
import curtainOpening from '../../../assets/images/ctc/wt-curtain-opening.webp'
import card4 from '../../../assets/images/ctc/wt-card-4.webp'
import card3 from '../../../assets/images/ctc/wt-card-3.webp'
import card2 from '../../../assets/images/ctc/wt-card-2.webp'
import card1 from '../../../assets/images/ctc/wt-card-1.webp'
import popupOff from '../../../assets/images/ctc/wt-popup-off.webp'
import popupOn from '../../../assets/images/ctc/wt-popup-on.webp'
import appIcon from '../../../assets/images/ctc/app-icon.webp'

/*
 * Close the Curtains case study visuals.
 *
 * Every layer in the walkthrough is rendered from the team's original
 * Figma prototype (12 exported states): the two video frames, the closing,
 * closed and tied-back curtains, the plot point summary card in its
 * 4/3/2/1 second states, the popup with its toggle off and on, and the
 * extension icon. The motion between those states is added for the
 * portfolio; the window bar and cursor are neutral stand-ins. It is not a
 * working extension.
 */

/* ── Timeline (ms) ──────────────────────────────────────────────── */

type Span = readonly [number, number]
const T = {
  cursorIn: [200, 500] as Span,
  toIcon: [500, 1400] as Span,
  clickIcon: 1450,
  popupOpen: [1550, 1900] as Span,
  toToggle: [2100, 3000] as Span,
  clickToggle: 3050,
  toggleOn: [3100, 3400] as Span,
  popupClose: [4100, 4450] as Span,
  cursorOut: [4100, 4500] as Span,
  closingIn: [5400, 6300] as Span,
  closingFade: [6450, 6700] as Span,
  closedIn: [6450, 7300] as Span,
  cardIn: [7450, 7800] as Span,
  countdownStart: 7850,
  cardOut: [11850, 12150] as Span,
  reopen: [12250, 12800] as Span,
  openingOut: [13050, 14000] as Span,
}
const END = 15000

const STEPS = [
  {
    label: 'Turn it on',
    start: 0,
    snap: 3700,
    title: 'The viewer turns it on',
    caption: 'The toggle switches from “Inactive on this tab” to “Active on this tab: Youtube”. Nothing changes until they do.',
  },
  {
    label: 'Curtains close',
    start: 4500,
    snap: 7350,
    title: 'A flagged scene starts',
    caption: 'Playback reaches a scene that was flagged before the video started. Instead of a jump cut, curtains close over the video.',
  },
  {
    label: 'Plot summary',
    start: 7400,
    snap: 8300,
    title: 'The story is kept',
    caption: 'A plot point summary takes the scene’s place: how relevant it was, how long was skipped and what changed. A countdown runs from 4 seconds to 1.',
  },
  {
    label: 'Curtains reopen',
    start: 12150,
    snap: 12850,
    title: 'The curtains reopen',
    caption: 'When the countdown ends, the curtains draw back.',
  },
  {
    label: 'Playback resumes',
    start: 12900,
    snap: 14600,
    title: 'Playback resumes',
    caption: 'The video continues after the skipped scene, and the viewer knows what happened in it.',
  },
] as const

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const prog = (t: number, [a, b]: Span) => clamp01((t - a) / (b - a))
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const lerp = (a: number, b: number, x: number) => a + (b - a) * x

interface Point {
  x: number
  y: number
}

/* Measured from the prototype's curtain layers, as % of the scene width.
   Closing: curtains end at 34.9% and start at 66.5%. Closed: the panels
   meet at a seam at 59.4%. Tied back: 37.9% and 67.6%. */
const SEAM = 59.4
const CLOSED_FROM = { l: 59.4 - 34.9, r: 66.5 - 59.4 }

/** Everything on stage, as a pure function of time. */
function sceneAt(t: number, icon: Point, toggle: Point) {
  const start: Point = { x: 46, y: 62 }
  let cursor: Point
  if (t < T.toToggle[0]) {
    const e = ease(prog(t, T.toIcon))
    cursor = { x: lerp(start.x, icon.x, e), y: lerp(start.y, icon.y, e) }
  } else {
    const e = ease(prog(t, T.toToggle))
    const out = ease(prog(t, T.cursorOut))
    cursor = { x: lerp(icon.x, toggle.x, e) - out * 3, y: lerp(icon.y, toggle.y, e) + out * 8 }
  }
  const click = (at: number) => clamp01((t - at) / 420)
  const ripple =
    t >= T.clickIcon && t < T.clickIcon + 420
      ? { at: icon, r: click(T.clickIcon) }
      : t >= T.clickToggle && t < T.clickToggle + 420
        ? { at: toggle, r: click(T.clickToggle) }
        : null

  // Curtains: each layer is split in two and slid from the sides. The
  // offsets are % of the scene width, outward from the curtain's place.
  const closingIn = ease(prog(t, T.closingIn))
  const closedIn = ease(prog(t, T.closedIn))
  const reopen = ease(prog(t, T.reopen))
  const openingOut = ease(prog(t, T.openingOut))
  const closing = {
    opacity: closingIn > 0 ? 1 - prog(t, T.closingFade) : 0,
    l: (1 - closingIn) * 37,
    r: (1 - closingIn) * 34,
  }
  const closed = {
    opacity: closedIn > 0 ? 1 - reopen : 0,
    l: (1 - closedIn) * CLOSED_FROM.l + reopen * 8,
    r: (1 - closedIn) * CLOSED_FROM.r + reopen * 4,
  }
  const opening = {
    opacity: reopen * (1 - prog(t, [T.openingOut[1] - 150, T.openingOut[1]])),
    l: openingOut * 40,
    r: openingOut * 34,
  }

  const n = t < T.countdownStart ? 4 : Math.max(1, 4 - Math.floor((t - T.countdownStart) / 1000))

  return {
    cursor,
    cursorOpacity: prog(t, T.cursorIn) * (1 - prog(t, T.cursorOut)),
    pressed: Math.abs(t - T.clickIcon) < 110 || Math.abs(t - T.clickToggle) < 110,
    ripple,
    popup: ease(prog(t, T.popupOpen)) * (1 - ease(prog(t, T.popupClose))),
    toggleOn: prog(t, T.toggleOn),
    closing,
    closed,
    opening,
    card: ease(prog(t, T.cardIn)) * (1 - ease(prog(t, T.cardOut))),
    seconds: n,
    resumed: t >= T.reopen[0],
  }
}

const stepAt = (t: number) => {
  let i = 0
  STEPS.forEach((s, n) => {
    if (t >= s.start) i = n
  })
  return i
}

// Lets the design decisions below jump the walkthrough to a step.
const GOTO_EVENT = 'ctc-walkthrough-step'

/* ── Walkthrough ───────────────────────────────────────────────── */

export function Flow() {
  const reduced = usePrefersReducedMotion()
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(false)
  const tRef = useRef(0)
  const figureRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLImageElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [targets, setTargets] = useState({ icon: { x: 95, y: 3.5 }, toggle: { x: 91.5, y: 30 } })
  const id = useId()

  const seek = useCallback((next: number) => {
    tRef.current = next
    setT(next)
  }, [])

  // Without motion, open on the first finished state rather than a blank frame.
  useEffect(() => {
    if (reduced && tRef.current === 0) seek(STEPS[0].snap)
    if (reduced) setPlaying(false)
  }, [reduced, seek])

  // Cursor targets follow the real layout (the popup is larger on phones).
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => {
      const s = stage.getBoundingClientRect()
      const i = iconRef.current?.getBoundingClientRect()
      const p = popupRef.current
      if (!i || !p || s.width === 0) return
      setTargets({
        icon: { x: ((i.left + i.width / 2 - s.left) / s.width) * 100, y: ((i.top + i.height / 2 - s.top) / s.height) * 100 },
        // Toggle centre inside the popup artwork (measured from the export).
        toggle: {
          x: ((p.offsetLeft + p.offsetWidth * 0.88) / stage.offsetWidth) * 100,
          y: ((p.offsetTop + p.offsetHeight * 0.436) / stage.offsetHeight) * 100,
        },
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [])

  // Playback clock.
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      const next = Math.min(END, tRef.current + dt)
      seek(next)
      if (next >= END) {
        setPlaying(false)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, seek])

  // Pause when scrolled out of view.
  useEffect(() => {
    const el = figureRef.current
    if (!el || !playing) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [playing])

  const goTo = useCallback(
    (n: number, focus = false) => {
      setPlaying(false)
      seek(STEPS[n].snap)
      if (focus) tabs.current[n]?.focus()
    },
    [seek],
  )

  // "Show in walkthrough" links from the design decisions.
  useEffect(() => {
    const onGoto = (e: Event) => {
      const n = (e as CustomEvent<number>).detail
      goTo(n)
      scrollToSection('flow', reduced)
    }
    window.addEventListener(GOTO_EVENT, onGoto)
    return () => window.removeEventListener(GOTO_EVENT, onGoto)
  }, [goTo, reduced])

  function togglePlay() {
    if (playing) return setPlaying(false)
    const at = tRef.current
    const current = STEPS[stepAt(at)]
    // From a finished state picked with the steps, replay that step from its start.
    if (at >= END) seek(0)
    else if (at === current.snap) seek(current.start)
    setPlaying(true)
  }

  function onKey(e: KeyboardEvent) {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      return goTo(e.key === 'Home' ? 0 : STEPS.length - 1, true)
    }
    if (!d) return
    e.preventDefault()
    goTo((stepAt(tRef.current) + d + STEPS.length) % STEPS.length, true)
  }

  const s = sceneAt(t, targets.icon, targets.toggle)
  const active = stepAt(t)
  const step = STEPS[active]
  const ended = t >= END
  const untouched = t === 0 && !playing

  const playLabel = playing ? 'Pause walkthrough' : ended ? 'Replay walkthrough' : 'Play walkthrough'

  return (
    <figure ref={figureRef} className="flex flex-col gap-3 rounded-[16px] bg-[#2a1416] p-2.5 text-white sm:gap-4 sm:p-4">
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="relative">
        <Stage s={s} stageRef={stageRef} iconRef={iconRef} popupRef={popupRef} />
        {untouched && !reduced && (
          <button
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center rounded-[10px] bg-black/35 transition-colors hover:bg-black/25 focus-visible:outline-white"
          >
            <span className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-5 text-[15px] font-semibold text-[#2a1416] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]">
              <PlayIcon />
              Play the walkthrough
              <span className="font-normal text-[#2a1416]/70">{Math.round(END / 1000)}s</span>
            </span>
          </button>
        )}
      </div>

      <div className="flex items-start gap-2.5 sm:gap-3">
        {!reduced && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playLabel}
            className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#2a1416] transition-colors hover:bg-white/90 focus-visible:outline-white"
          >
            {playing ? <PauseIcon /> : ended ? <ReplayIcon /> : <PlayIcon />}
          </button>
        )}
        <div role="tablist" aria-label="Walkthrough steps" onKeyDown={onKey} className="grid flex-1 grid-cols-5 gap-1.5 sm:gap-2">
          {STEPS.map((st, n) => {
            const nextStart = STEPS[n + 1]?.start ?? END
            const fill = n < active ? 1 : n > active ? 0 : clamp01((t - st.start) / (nextStart - st.start))
            return (
              <button
                key={st.label}
                ref={(el) => {
                  tabs.current[n] = el
                }}
                role="tab"
                type="button"
                id={`${id}-tab-${n}`}
                aria-selected={active === n}
                aria-controls={`${id}-panel`}
                tabIndex={active === n ? 0 : -1}
                onClick={() => goTo(n)}
                className="group flex min-h-11 flex-col gap-1.5 rounded-[6px] pt-1 text-left focus-visible:outline-white"
              >
                <span aria-hidden="true" className="block h-[3px] w-full overflow-hidden rounded-full bg-white/20">
                  <span className="block h-full origin-left rounded-full bg-white" style={{ transform: `scaleX(${fill})` }} />
                </span>
                <span
                  className={cn(
                    'text-[12px] leading-[1.25] transition-colors sm:text-[13.5px]',
                    active === n ? 'font-semibold text-white' : 'text-white/70 group-hover:text-white',
                  )}
                >
                  <span className="tabular-nums">{n + 1}</span>
                  <span className="hidden min-[400px]:inline"> {st.label}</span>
                  <span className="sr-only min-[400px]:hidden"> {st.label}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true" className="min-h-[8.75rem] min-[480px]:min-h-[6.5rem] sm:min-h-[4.75rem]">
        <p className="font-serif-soft text-[1.1875rem] font-[540] leading-tight">{step.title}</p>
        <p className="mt-1 text-[14.5px] leading-[1.5] text-white/85">{step.caption}</p>
      </div>
      <figcaption className="border-t border-white/10 pt-2.5 text-[12.5px] leading-[1.45] text-white/65">
        Animated for this portfolio from the layers of our original Figma prototype. Silent, and it only plays when you press play.
        {reduced && ' Motion is off to match your reduced-motion setting: use the steps to move through it.'}
      </figcaption>
    </figure>
  )
}

/* The stage itself: decorative, so hidden from assistive tech; the step
   title and caption carry the meaning. Every size inside is a percentage or
   container unit, so it scales from a 320px phone to desktop. */
const CARDS = [card1, card2, card3, card4]

// One prototype curtain layer, split into a left and right side that slide
// independently. `split` is where the layer is cut, as % of its width.
function Curtain({ src, split, state }: { src: string; split: number; state: { opacity: number; l: number; r: number } }) {
  if (state.opacity <= 0) return null
  const layer = 'absolute inset-0 h-full w-full max-w-none'
  return (
    <div className="absolute inset-0" style={{ opacity: state.opacity }}>
      <img src={src} alt="" className={layer} style={{ clipPath: `inset(0 ${100 - split}% 0 0)`, transform: `translateX(-${state.l}%)` }} />
      <img src={src} alt="" className={layer} style={{ clipPath: `inset(0 0 0 ${split}%)`, transform: `translateX(${state.r}%)` }} />
    </div>
  )
}

function Stage({
  s,
  stageRef,
  iconRef,
  popupRef,
}: {
  s: ReturnType<typeof sceneAt>
  stageRef: RefObject<HTMLDivElement | null>
  iconRef: RefObject<HTMLImageElement | null>
  popupRef: RefObject<HTMLDivElement | null>
}) {
  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="@container relative w-full select-none overflow-hidden rounded-[10px] bg-[#0f0f0f]"
      style={{ aspectRatio: '924 / 543' }}
    >
      {/* Neutral window bar with the extension's icon. */}
      <div className="absolute inset-x-0 top-0 flex h-[7%] items-center justify-between bg-[#221c1d] px-[2.2%]">
        <div className="flex gap-[0.8cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="block h-[1cqw] w-[1cqw] rounded-full bg-white/25" />
          ))}
        </div>
        <img ref={iconRef} src={appIcon} alt="" className="aspect-square h-[68%] rounded-[22%]" />
      </div>

      {/* The prototype's player area: video frame, curtains and summary card
          share one coordinate space, exactly as they sit in the Figma file. */}
      <div className="absolute inset-x-0 bottom-0 top-[7%] overflow-hidden">
        <img src={frameBefore} alt="" className="absolute inset-0 h-full w-full" style={{ opacity: s.resumed ? 0 : 1 }} />
        <img src={frameAfter} alt="" className="absolute inset-0 h-full w-full" style={{ opacity: s.resumed ? 1 : 0 }} />

        <Curtain src={curtainClosing} split={50} state={s.closing} />
        <Curtain src={curtainClosed} split={SEAM} state={s.closed} />
        <Curtain src={curtainOpening} split={50} state={s.opening} />

        {/* Plot point summary, in its original position, with the
            prototype's own 4, 3, 2 and 1 second states. */}
        <div
          className="absolute"
          style={{
            left: '29.87%',
            top: '33.86%',
            width: '50.65%',
            aspectRatio: '961 / 464',
            opacity: s.card,
            transform: `translateY(${(1 - s.card) * 5}%)`,
          }}
        >
          {CARDS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              className="absolute inset-0 h-full w-full"
              style={{ opacity: s.seconds === i + 1 ? 1 : 0 }}
            />
          ))}
        </div>
      </div>

      {/* Extension popup from the prototype: the off and on states
          crossfade, so the toggle is the original artwork. */}
      <div
        ref={popupRef}
        className="absolute right-[2.5%] top-[8.5%] w-[54%] @max-[30rem]:w-[64%]"
        style={
          {
            aspectRatio: '1060 / 794',
            opacity: s.popup,
            transform: `scale(${0.94 + 0.06 * s.popup})`,
            transformOrigin: '92% 0%',
            filter: 'drop-shadow(0 1.4cqw 2cqw rgba(0,0,0,0.5))',
          } as CSSProperties
        }
      >
        <img src={popupOff} alt="" className="absolute inset-0 block h-full w-full" />
        <img src={popupOn} alt="" className="absolute inset-0 block h-full w-full" style={{ opacity: s.toggleOn }} />
      </div>

      {s.ripple && (
        <span
          className="absolute rounded-full border-2 border-white"
          style={{
            left: `${s.ripple.at.x}%`,
            top: `${s.ripple.at.y}%`,
            width: '4cqw',
            height: '4cqw',
            opacity: 0.7 * (1 - s.ripple.r),
            transform: `translate(-50%, -50%) scale(${0.4 + 1.2 * s.ripple.r})`,
          }}
        />
      )}

      {/* Demo cursor: exists only inside this stage. */}
      <svg
        viewBox="0 0 24 24"
        className="absolute w-[2.6cqw] min-w-[13px]"
        style={{
          left: `${s.cursor.x}%`,
          top: `${s.cursor.y}%`,
          opacity: s.cursorOpacity,
          transform: `scale(${s.pressed ? 0.82 : 1})`,
          transformOrigin: '15% 10%',
          filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
        }}
      >
        <path d="M3.5 2.5 19 12.3l-6.9 1.3-3.6 6.3L3.5 2.5Z" fill="#fff" stroke="#1a1212" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M6 4.2v11.6a.8.8 0 0 0 1.2.7l9.2-5.8a.8.8 0 0 0 0-1.4L7.2 3.5A.8.8 0 0 0 6 4.2Z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      <rect x="5" y="4" width="3.4" height="12" rx="1" />
      <rect x="11.6" y="4" width="3.4" height="12" rx="1" />
    </svg>
  )
}

function ReplayIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10a6 6 0 1 0 1.8-4.3M4 3.5v3.2h3.2" />
    </svg>
  )
}

/* ── Decisions ───────────────────────────────────────────────────── */

const DECISIONS: { title: string; text: string; step?: number }[] = [
  { title: 'Off by default, on by choice', text: 'Nothing changes until the viewer switches it on, and only for the tab they’re watching.', step: 0 },
  { title: 'Scenes flagged before playback', text: 'As designed, scenes are identified when a title is prepared, not while someone watches. Nothing is monitored in real time.' },
  { title: 'Preserving plot context', text: 'Each skip is replaced by a short summary: how relevant the scene was, how long was skipped and what changed.', step: 2 },
  { title: 'A curtain, not a jump cut', text: 'Curtains close over the video and a countdown leads back in, so the skip feels deliberate instead of abrupt.', step: 1 },
]

const FUTURE = [
  'How would viewers undo an incorrect skip?',
  'How could viewers personalize what gets skipped?',
  'How can a summary keep the context without spoiling what comes next?',
]

export function Decisions() {
  return (
    <div className="flex flex-col gap-5">
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {DECISIONS.map((d) => (
          <div key={d.title} className="flex flex-col border-t border-blush-200 pt-2.5">
            <dt className="font-serif-soft text-[1.125rem] font-[560] text-rose-ink">{d.title}</dt>
            <dd className="mt-1 text-[14.5px] leading-[1.5] text-graphite">{d.text}</dd>
            {d.step !== undefined && (
              <dd>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent(GOTO_EVENT, { detail: d.step }))}
                  className="mt-1 inline-flex min-h-10 items-center gap-1.5 rounded-sm text-[14px] font-medium text-rose-ink underline decoration-rose-ink/35 underline-offset-4 hover:decoration-rose-ink"
                >
                  See it in the walkthrough
                  <span className="sr-only">: step {d.step + 1}, {STEPS[d.step].label}</span>
                </button>
              </dd>
            )}
          </div>
        ))}
      </dl>
      <div className="rounded-[14px] border border-dashed border-blush-300 p-4">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-graphite-soft">Future considerations, not in the prototype</p>
        <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 marker:text-blush-300">
          {FUTURE.map((q) => (
            <li key={q} className="text-[14.5px] leading-[1.5] text-graphite">
              {q}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── Scope ───────────────────────────────────────────────────────── */

export function Scope() {
  const cols = [
    { title: 'Prototyped in Figma', items: ['Extension popup and opt-in toggle', 'Curtain transition over the video', 'Plot point summary with countdown'] },
    { title: 'Proposed, not built', items: ['Preprocessing each title to find scene boundaries', 'AI-generated summaries for flagged scenes', 'Automatic skipping during playback'] },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cols.map((c) => (
        <div key={c.title} className="border-t-2 border-rose-ink/60 pt-3">
          <p className="font-serif-soft text-[1.125rem] font-[560] text-graphite">{c.title}</p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {c.items.map((i) => (
              <li key={i} className="text-[14.5px] leading-[1.5] text-graphite">
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
