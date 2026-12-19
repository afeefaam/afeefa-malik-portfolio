import { useId, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../../../lib/cn'

/**
 * Interactive demonstration of the proposed flexible hero (report p25).
 *
 * Only the five states documented in the report are offered: no free-form
 * toggling, because the design's own guardrail says not every option can be
 * enabled at once and the report doesn't list which combinations are
 * invalid. Copy is the mockup's placeholder text (it doubles as the
 * character limits); colours are taken from the PDF's vector layer
 * (#59779A accents, #131313 text, #757575 input border).
 *
 * The preview is a visual rebuild, not working UI: its inputs and buttons
 * are inert shapes (nothing can be typed or submitted), hidden from
 * assistive tech, with a live text summary of the current state instead.
 * Height eases between variants so the page below doesn't jump.
 */

type VariantId = 'base' | 'media' | 'email' | 'cards' | 'full'

const VARIANTS: { id: VariantId; label: string; name: string; summary: string; media?: boolean; email?: boolean; cards?: boolean; cta?: boolean }[] = [
  { id: 'base', label: 'Text only', name: 'Base hero, text only', summary: 'Eyebrow, headline, subhead and a Get access button.', cta: true },
  { id: 'media', label: '+ Media', name: 'Base hero with media', summary: 'The base hero with an image or video beside the text.', media: true, cta: true },
  { id: 'email', label: '+ Email capture', name: 'Base hero with email capture', summary: 'The base hero with an email field and Sign up button in place of Get access.', email: true },
  { id: 'cards', label: '+ Callout cards', name: 'Base hero with callout cards', summary: 'The base hero with three feature callouts, then Get access.', cards: true, cta: true },
  { id: 'full', label: 'Fully flexible', name: 'Fully flexible hero', summary: 'Media, three feature callouts and email capture together.', media: true, cards: true, email: true },
]

const PARTS: { key: 'text' | 'media' | 'cards' | 'email' | 'cta'; label: string }[] = [
  { key: 'text', label: 'Text' },
  { key: 'media', label: 'Media' },
  { key: 'cards', label: 'Callout cards' },
  { key: 'email', label: 'Email capture' },
  { key: 'cta', label: 'Button' },
]

const ACCENT = '#59779A'
const INK = '#131313'

export function FlexibleHeroDemo() {
  const [id, setId] = useState<VariantId>('base')
  const groupName = useId()
  const v = VARIANTS.find((x) => x.id === id)!
  const on = { text: true, media: !!v.media, cards: !!v.cards, email: !!v.email, cta: !!v.cta }

  // Ease the frame's height between variants instead of jumping.
  const inner = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number>()
  useLayoutEffect(() => {
    const el = inner.current
    if (!el) return
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <figure className="flex flex-col gap-3 rounded-[16px] bg-blush-50 p-3 sm:p-4">
      <fieldset>
        <legend className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-graphite-soft">Try the variants</legend>
        <div className="grid grid-cols-2 gap-1.5 min-[560px]:grid-cols-3 lg:flex lg:flex-nowrap">
          {VARIANTS.map((x, n) => (
            <label key={x.id} className={cn('cursor-pointer', n === VARIANTS.length - 1 && 'col-span-2 min-[560px]:col-span-1')}>
              <input type="radio" name={groupName} value={x.id} checked={id === x.id} onChange={() => setId(x.id)} className="peer sr-only" />
              <span
                className={cn(
                  'flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[14px] font-medium transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rose-ink',
                  id === x.id ? 'border-rose-ink bg-rose-ink text-white' : 'border-blush-300 bg-card text-graphite hover:border-rose-ink/60',
                )}
              >
                {id === x.id && (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                )}
                {x.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <ul aria-label="Parts in this variant" className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
        {PARTS.map((part) => (
          <li key={part.key} className={cn('flex items-center gap-1.5 transition-colors', on[part.key] ? 'text-graphite' : 'text-graphite-soft/70')}>
            <span
              aria-hidden="true"
              className={cn('h-2 w-2 rounded-full border transition-colors', on[part.key] ? 'border-rose-ink bg-rose-ink' : 'border-blush-300 bg-transparent')}
            />
            {part.label}
            <span className="sr-only">{on[part.key] ? ': on' : ': off'}</span>
          </li>
        ))}
      </ul>

      <p aria-live="polite" className="sr-only">
        Showing {v.name}. {v.summary}
      </p>

      {/* Visual rebuild of the mockup. Keyed so each switch fades in. */}
      <div
        aria-hidden="true"
        className="@container overflow-hidden rounded-[10px] border border-blush-200 bg-white motion-safe:transition-[height] motion-safe:duration-300 motion-safe:ease-out"
        style={{ height }}
      >
        <div ref={inner}>
        <div key={id} className="motion-safe:animate-[demo-fade_220ms_ease-out] p-5 @xl:p-8" style={{ fontFamily: '"Open Sans", "Segoe UI", system-ui, sans-serif', color: INK }}>
          <div className={cn('grid gap-5', v.media && '@xl:grid-cols-[1.15fr_1fr] @xl:items-center @xl:gap-8')}>
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: ACCENT }}>
                Eyebrow text
              </p>
              <p className="mt-2 text-[1.3rem] font-semibold leading-[1.2] @xl:text-[1.7rem]">Headline max character count is approximately seventy-five characters long.</p>
              <p className="mt-2.5 text-[12.5px] leading-[1.5] opacity-80 @xl:text-[13.5px]">
                Subhead approx 150 characters lorem ipsum dolor sit amet, consectetuer adipiscing elit aenean commodo ligula eget dolor aenean massa cum sociis.
              </p>
              {v.cta && !v.cards && <Button>Get access</Button>}
              {v.email && !v.cards && <EmailCapture />}
            </div>
            {v.media && <Media />}
          </div>

          {v.cards && (
            <>
              <ul className="mt-6 grid gap-4 @lg:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <li key={i} className="flex gap-2.5">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                      <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z M4 7.5 12 12l8-4.5M12 12v9" />
                    </svg>
                    <div>
                      <p className="text-[13px] font-semibold leading-snug">Feature or product title max character count of approx 50</p>
                      <p className="mt-1 text-[11.5px] leading-[1.45] opacity-80">Short description of approximately 100 characters lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                    </div>
                  </li>
                ))}
              </ul>
              {v.cta && <Button>Get access</Button>}
              {v.email && <EmailCapture />}
            </>
          )}
        </div>
        </div>
      </div>

      <figcaption className="text-[13.5px] leading-[1.45] text-graphite-soft">
        <span className="font-medium text-graphite">{v.name}.</span> A portfolio reconstruction of my proposed component, rebuilt from my mockups. It isn’t the BlackBerry CMS, and its email field and buttons are mock controls. The design’s guardrail says not every option can be on at once, so only the five documented variants are shown.
      </figcaption>
    </figure>
  )
}

function Button({ children }: { children: string }) {
  return (
    <span className="mt-4 inline-flex items-center rounded-[3px] px-3 py-1.5 text-[11.5px] font-semibold text-white" style={{ backgroundColor: ACCENT }}>
      {children}
    </span>
  )
}

function EmailCapture() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="inline-flex w-44 items-center rounded-[3px] border bg-white px-2.5 py-1.5 text-[11.5px]" style={{ borderColor: '#757575', color: '#4D4D4D' }}>
        Your email
      </span>
      <span className="inline-flex items-center gap-1 rounded-[3px] px-3 py-1.5 text-[11.5px] font-semibold text-white" style={{ backgroundColor: ACCENT }}>
        Sign up <span>→</span>
      </span>
    </div>
  )
}

function Media() {
  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-[4px] bg-[#EBEBEB]">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E0E0E0] ring-8 ring-[#E6E6E6]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#9A9A9A]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="m4 16 4.5-4.5 4 4 2.5-2.5L20 18" />
          <circle cx="15.5" cy="9.5" r="1.5" />
        </svg>
      </div>
    </div>
  )
}
