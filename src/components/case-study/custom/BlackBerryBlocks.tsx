import type { ReactNode } from 'react'
import { cn } from '../../../lib/cn'
import { Zoomable } from '../Zoomable'
import { FlexibleHeroDemo } from './FlexibleHeroDemo'
import curHero from '../../../assets/images/blackberry/cur-hero.webp'
import recTextHero from '../../../assets/images/blackberry/rec-text-hero.webp'
import mHeroDefault from '../../../assets/images/blackberry/m-hero-default.webp'
import mHeroAccentLight from '../../../assets/images/blackberry/m-hero-accent-light.webp'
import mHeroAccentDark from '../../../assets/images/blackberry/m-hero-accent-dark.webp'
import curCards from '../../../assets/images/blackberry/cur-cards.webp'
import recCards from '../../../assets/images/blackberry/rec-cards.webp'
import mCardsDefault from '../../../assets/images/blackberry/m-cards-default.webp'
import mCardsAccentLight from '../../../assets/images/blackberry/m-cards-accent-light.webp'
import mCardsAccentDark from '../../../assets/images/blackberry/m-cards-accent-dark.webp'
import redxCurrent from '../../../assets/images/blackberry/redx-current.webp'
import redxIcons from '../../../assets/images/blackberry/redx-icons.webp'
import flexibleHero from '../../../assets/images/blackberry/flexible-hero.webp'
import recHeroMedia from '../../../assets/images/blackberry/rec-hero-media.webp'
import recSlim from '../../../assets/images/blackberry/rec-slim.webp'
import recEmail from '../../../assets/images/blackberry/rec-email.webp'
import recTabbed from '../../../assets/images/blackberry/rec-tabbed.webp'
import timelineConcept from '../../../assets/images/blackberry/timeline.webp'

/*
 * BlackBerry case study visuals. Every number, quote, label and image comes
 * from Afeefa's 43-page evaluation report (source page noted inline).
 * Participants stay anonymous as "User 1–4". Recommended designs are the
 * annotation-free versions from the report's component collection (p40).
 */

const panel = 'rounded-[14px] bg-blush-50 p-4 sm:p-5'
const kicker = 'text-[12px] font-semibold uppercase tracking-[0.12em] text-graphite-soft'

function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn(kicker, className)}>{children}</p>
}

function Quote({ text, who }: { text: string; who: string }) {
  return (
    <blockquote className="border-l-2 border-rose-ink/40 pl-4">
      <p className="font-serif-soft text-[1.125rem] font-[480] italic leading-snug text-graphite">“{text}”</p>
      <cite className="mt-1.5 block text-[13px] not-italic text-graphite-soft">{who}</cite>
    </blockquote>
  )
}

/* ── Overview ─────────────────────────────────────────────── p5 ── */

export function TwoLayers() {
  const layer = (tag: string, title: string, who: string) => (
    <div className="rounded-[12px] border border-blush-200 bg-card px-4 py-3">
      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-rose-ink">{tag}</p>
      <p className="mt-0.5 font-serif-soft text-[1.1875rem] font-[560] leading-tight text-graphite">{title}</p>
      <p className="mt-1 text-[14.5px] leading-[1.45] text-graphite">{who}</p>
    </div>
  )
  return (
    <figure className={panel}>
      <div className="grid items-stretch gap-2 md:grid-cols-[1fr_auto_1fr] md:gap-3">
        {layer('Inside the CMS', 'Content authors', 'Build and update pages from a shared library of Storyblok components.')}
        <div aria-hidden="true" className="flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-rose-ink md:flex-col">
          <svg viewBox="0 0 24 24" className="h-5 w-5 rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          shapes
        </div>
        {layer('On the live site', 'Visitors', 'Government and enterprise buyers trying to understand what BlackBerry offers.')}
      </div>
      <figcaption className="mt-3 text-[14.5px] text-graphite">Problems in the authoring layer show up as problems on the live site, so I evaluated both.</figcaption>
    </figure>
  )
}

/* ── Approach ───────────────────────────────────── p2, p7, p8, p10 ── */

const SEVERITY = [
  { n: 4, name: 'Critical' },
  { n: 3, name: 'High' },
  { n: 2, name: 'Medium' },
  { n: 1, name: 'Low' },
  { n: 0, name: 'Observation' },
]

export function Methods() {
  const methods = [
    { name: 'Heuristic inspection', text: "Nielsen's 10 heuristics, applied across every page I evaluated." },
    { name: 'Content author interviews', text: 'Four internal stakeholders who author content, each with a different perspective, on how they build and maintain pages.' },
    { name: 'Exploratory review', text: 'Task-based walkthroughs of the main visitor journeys, annotated page by page.' },
  ]
  return (
    <div className="flex flex-col gap-4">
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        {methods.map((m) => (
          <div key={m.name} className="border-t border-blush-200 pt-2.5">
            <dt className="font-serif-soft text-[1.0625rem] font-[560] text-rose-ink">{m.name}</dt>
            <dd className="mt-0.5 text-[14.5px] leading-[1.5] text-graphite">{m.text}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <Kicker className="shrink-0">Severity, 0–4</Kicker>
        <ol className="flex flex-wrap gap-1.5">
          {SEVERITY.map((s) => (
            <li key={s.n} className="rounded-full border border-blush-200 bg-card px-2.5 py-1 text-[13px] text-graphite">
              <span className="font-semibold text-rose-ink">{s.n}</span> {s.name}
            </li>
          ))}
        </ol>
      </div>
      <p className="text-[14px] leading-[1.5] text-graphite-soft">
        Ratings weighed frequency, reach, impact on conversion and recoverability. Nothing was rated High or Critical without at least two sources of evidence.
      </p>
    </div>
  )
}

const THEMES = [
  { name: 'Component inflexibility', mentions: 8, people: 3 },
  { name: 'Publishing friction', mentions: 7, people: 3 },
  { name: 'Time-consuming workarounds', mentions: 6, people: 2 },
  { name: 'Missing formatting controls', mentions: 5, people: 1 },
  { name: 'Visual editor inaccuracy', mentions: 3, people: 1 },
]

export function Themes() {
  const max = Math.max(...THEMES.map((t) => t.mentions))
  return (
    <div className="grid items-center gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-8">
      <figure className={panel}>
        <Kicker>Interview themes</Kicker>
        <ul className="mt-3 flex flex-col gap-2.5">
          {THEMES.map((t) => (
            <li key={t.name}>
              <div className="flex flex-col text-[14.5px] min-[420px]:flex-row min-[420px]:items-baseline min-[420px]:justify-between min-[420px]:gap-3">
                <span className="font-medium text-graphite">{t.name}</span>
                <span className="shrink-0 text-[13.5px] tabular-nums text-graphite-soft">
                  {t.mentions} mentions · {t.people} of 4 authors
                </span>
              </div>
              <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-blush-100">
                <div className={cn('h-2 rounded-full', t.people >= 2 ? 'bg-rose-ink' : 'bg-blush-300')} style={{ width: `${(t.mentions / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <figcaption className="mt-3 text-[13.5px] leading-[1.45] text-graphite-soft">
          Qualitative findings from four internal content authors (29 pain points). Mentions count how often a theme came up across the interviews; authors count how many of the four raised it. Themes raised by two or more (darker bars) were treated as systemic.
        </figcaption>
      </figure>
      <Quote text="I probably spent a day just struggling and fighting with tables until I finally gave up." who="Content author, User 2" />
    </div>
  )
}

/* ── Design constraints ─────────────────────────── p14, p16, p25 ── */

const CONSTRAINTS = [
  { title: 'Extend, don’t replace', text: 'Each proposal is a variant of a component authors already use: the hero without its visual band, the card with bullets, a slimmer callout.' },
  { title: 'Existing themes', text: 'Every design is shown in BlackBerry’s existing themes: Default light, Accent light and Accent dark.' },
  { title: 'Existing content rules', text: 'Headline and subhead lengths follow the current component specs.' },
  { title: 'Guardrails on flexibility', text: 'Not every hero option can be switched on at once.' },
]

export function Constraints() {
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {CONSTRAINTS.map((c) => (
        <div key={c.title} className="border-t border-blush-200 pt-2.5">
          <dt className="font-serif-soft text-[1.0625rem] font-[560] text-rose-ink">{c.title}</dt>
          <dd className="mt-0.5 text-[14.5px] leading-[1.5] text-graphite">{c.text}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ── Findings ──────────────────────────── p13–14, p23–24, p27–28, p40 ── */

interface Shot {
  src: string
  alt: string
}

interface FindingProps {
  meta: string
  title: string
  problem: string
  /** Shared frame ratio so Current and Recommended render at the same size. */
  frame: string
  current: Shot & { caption: string }
  recommended: Shot & { caption: string; pad?: boolean }
  mobile?: { ratio: string; label: string; shots: (Shot & { theme: string })[] }
  notes: { label: string; content: ReactNode }[]
}

function Finding({ meta, title, problem, frame, current, recommended, mobile, notes }: FindingProps) {
  return (
    <article className="flex flex-col gap-4 border-t border-blush-200 pt-6 first:border-t-0 first:pt-0">
      <header>
        <p className="text-[13px] text-graphite-soft">{meta}</p>
        <h3 className="mt-1 font-serif-soft text-[1.5rem] font-[560] leading-tight text-graphite sm:text-[1.75rem]">{title}</h3>
        <p className="mt-1.5 max-w-2xl text-[15.5px] leading-[1.55] text-graphite">{problem}</p>
      </header>

      <div className="grid gap-3 md:grid-cols-2">
        {[
          { label: 'Current', tone: 'text-graphite-soft', shot: current },
          { label: 'Recommended', tone: 'text-rose-ink', shot: recommended },
        ].map(({ label, tone, shot }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <p className={cn('text-[12px] font-semibold uppercase tracking-[0.12em]', tone)}>{label}</p>
            <Zoomable
              src={shot.src}
              alt={shot.alt}
              caption={shot.caption}
              aspect={frame}
              frameClassName={cn('border bg-white', label === 'Recommended' ? 'border-rose-ink/30' : 'border-blush-200')}
              imgClassName={'pad' in shot && shot.pad ? 'p-[8%]' : 'p-2'}
            />
          </div>
        ))}
      </div>

      {mobile && (
        <div className={cn(panel, 'p-3 sm:p-4')}>
          <Kicker className="mb-2">{mobile.label}</Kicker>
          <ul className="grid grid-cols-3 gap-2 sm:gap-3">
            {mobile.shots.map((m) => (
              <li key={m.src}>
                <Zoomable src={m.src} alt={m.alt} caption={m.theme} aspect={mobile.ratio} frameClassName="bg-white" />
              </li>
            ))}
          </ul>
        </div>
      )}

      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
        {notes.map((n) => (
          <div key={n.label} className="border-t border-blush-200 pt-2">
            <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-graphite-soft">{n.label}</dt>
            <dd className="mt-1 text-[14.5px] leading-[1.5] text-graphite">{n.content}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export function FindingTextHero() {
  return (
    <Finding
      meta="Content authoring · Priority: High · Audit: hero used 7 times"
      title="Introducing a text-only hero"
      problem="The hero always required the Next.js visual band, even when authors only needed a headline and a line of text."
      frame="2.6 / 1"
      current={{ src: curHero, alt: 'Current hero: eyebrow, headline and subhead above a mandatory band of Next.js logos', caption: 'The visual band is mandatory.' }}
      recommended={{ src: recTextHero, alt: 'Recommended text-only hero: eyebrow, headline and subhead with no visual band', caption: 'Text-only variant, desktop.' }}
      mobile={{
        ratio: '1.12 / 1',
        label: 'Mobile, in the existing themes',
        shots: [
          { src: mHeroDefault, theme: 'Default, light', alt: 'Text-only hero on mobile, default theme, light mode' },
          { src: mHeroAccentLight, theme: 'Accent, light', alt: 'Text-only hero on mobile, accent theme, light mode' },
          { src: mHeroAccentDark, theme: 'Accent, dark', alt: 'Text-only hero on mobile, accent theme, dark mode' },
        ],
      }}
      notes={[
        { label: 'Evidence', content: <>Authors described pages that only needed a headline and text. “I’d like a plain text only hero.” (User 2)</> },
        { label: 'Decision', content: 'Make the visual optional with a text-only variant that keeps the existing styles and themes.' },
        { label: 'Benefit', content: 'Clean introductions for solution, landing, resource and campaign pages, without workarounds.' },
        { label: 'Consideration', content: 'Low risk. Without the visual, the heading hierarchy carries the page.' },
      ]}
    />
  )
}

export function FindingCards() {
  return (
    <Finding
      meta="Content authoring · Priority: High · Audit: card used 22 times"
      title="More flexible card formatting"
      problem="Cards only allowed plain text, so authors couldn’t pull out key points in a scannable way."
      frame="1.45 / 1"
      current={{ src: curCards, alt: 'Current card carousel: image, title, text, date and category, with no formatting controls', caption: 'Plain-text cards in a carousel.' }}
      recommended={{ src: recCards, alt: 'Recommended three-card layout: each card has a title, up to three bullet points and a button inside the card', caption: 'Three cards, up to three bullets, button inside each card.' }}
      mobile={{
        ratio: '0.47 / 1',
        label: 'Mobile, in the existing themes',
        shots: [
          { src: mCardsDefault, theme: 'Default, light', alt: 'Card layout on mobile, default theme, light mode' },
          { src: mCardsAccentLight, theme: 'Accent, light', alt: 'Card layout on mobile, accent theme, light mode' },
          { src: mCardsAccentDark, theme: 'Accent, dark', alt: 'Card layout on mobile, accent theme, dark mode' },
        ],
      }}
      notes={[
        { label: 'Evidence', content: <>“We have no control over the text in a card. We can’t even add bullets.” (User 2)</> },
        { label: 'Decision', content: 'Bullets inside the existing card, capped at three, with the button moved into each card.' },
        { label: 'Benefit', content: 'More scannable product, feature and resource cards without breaking consistency.' },
        { label: 'Consideration', content: 'Low risk. Bullets need real list markup for screen readers.' },
      ]}
    />
  )
}

export function FindingRedX() {
  return (
    <Finding
      meta="Website UX, my individual analysis · Priority: High · Heuristic #2"
      title="Clarifying security iconography"
      problem="Red X icons were used as list markers across the site. On this page they mark security threats, but a red X usually signals an error or a missing feature."
      frame="16 / 9"
      current={{ src: redxCurrent, alt: 'Secure Communications page section listing threats such as Command Interception and Manipulation, each marked with a red X icon', caption: 'A red X beside each threat.' }}
      recommended={{ src: redxIcons, alt: 'A red X followed by an arrow to three recommended icons: shield alert, shield with X, and alert circle', caption: 'Warning and security icons instead.', pad: true }}
      notes={[
        { label: 'Evidence', content: <>Three of four participants raised it unprompted. “I thought something was broken when I first saw them.” (User 1)</> },
        { label: 'Decision', content: 'Swap the red X for a shield alert, shield or alert circle that fits BlackBerry’s security messaging.' },
        { label: 'Benefit', content: 'Icons that match what visitors expect, so nothing looks broken, and that support BlackBerry’s security messaging.' },
      ]}
    />
  )
}

/* ── Automated audit ─────────────────────────────────────────────── */

const line = 'bg-rose-ink/45'

/** A straight connector with an arrowhead, pointing down. */
function Down() {
  return (
    <div aria-hidden="true" className="flex h-7 flex-col items-center">
      <span className={cn('w-[1.5px] flex-1', line)} />
      <svg viewBox="0 0 10 6" className="h-1.5 w-2.5 text-rose-ink/60" fill="currentColor">
        <path d="M0 0h10L5 6Z" />
      </svg>
    </div>
  )
}

/** Splits one step into two parallel outputs, or merges them back. */
function Fork({ merge }: { merge?: boolean }) {
  const drop = (x: string) => (
    <span className={cn('absolute h-1/2 w-[1.5px] -translate-x-1/2', line, x, merge ? 'top-0' : 'bottom-0')} />
  )
  return (
    <div aria-hidden="true" className="relative h-8 w-full">
      <span className={cn('absolute left-1/2 h-1/2 w-[1.5px] -translate-x-1/2', line, merge ? 'bottom-0' : 'top-0')} />
      <span className={cn('absolute left-1/4 right-1/4 top-1/2 h-[1.5px]', line)} />
      {drop('left-1/4')}
      {drop('left-3/4')}
    </div>
  )
}

function Node({ title, text, art, tone, stack }: { title: string; text?: string; art?: ReactNode; tone?: 'accent' | 'result'; stack?: boolean }) {
  return (
    <div
      className={cn(
        'flex w-full gap-3 rounded-[12px] border px-3.5 py-3',
        stack ? 'h-full flex-col items-start' : 'items-center',
        tone === 'result' ? 'border-rose-ink bg-rose-ink text-white' : 'bg-card text-graphite',
        tone === 'accent' ? 'border-rose-ink/40' : tone !== 'result' && 'border-blush-200',
      )}
    >
      {art && (
        <div aria-hidden="true" className={cn('flex h-[52px] shrink-0 items-center', stack ? 'justify-start' : 'w-[72px] justify-center')}>
          {art}
        </div>
      )}
      <div className="min-w-0">
        <p className="font-serif-soft text-[1.0625rem] font-[560] leading-tight">{title}</p>
        {text && <p className={cn('mt-1 text-[13.5px] leading-[1.45]', tone === 'result' ? 'text-white/85' : 'text-graphite')}>{text}</p>}
      </div>
    </div>
  )
}

/* Small schematic drawings. They show the *shape* of each step, not data. */
const PagesArt = (
  <div className="relative h-[52px] w-[60px]">
    {[0, 1, 2].map((i) => (
      <div key={i} className="absolute h-[40px] w-[32px] rounded-[3px] border border-blush-300 bg-white" style={{ left: i * 12, top: 12 - i * 6 }}>
        <div className="mx-1 mt-1.5 h-[3px] rounded bg-blush-200" />
        <div className="mx-1 mt-1 h-[8px] rounded-[2px] bg-blush-100" />
        <div className="mx-1 mt-1 h-[8px] rounded-[2px] bg-blush-100" />
      </div>
    ))}
  </div>
)
const ScriptArt = (
  <div className="flex h-[44px] w-[64px] items-center justify-center rounded-[8px] bg-rose-ink text-white">
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7 3 12l5 5M16 7l5 5-5 5" />
    </svg>
  </div>
)
const TotalsArt = (
  <div className="flex w-[84px] flex-col gap-1.5">
    {[100, 72, 40, 18].map((w) => (
      <div key={w} className="h-[7px] rounded-full bg-rose-ink/70" style={{ width: `${w}%` }} />
    ))}
  </div>
)
const PageCountsArt = (
  <div className="flex gap-1.5">
    {[3, 2].map((n, i) => (
      <div key={i} className="flex h-[50px] w-[36px] flex-col gap-1 rounded-[3px] border border-blush-300 bg-white p-1">
        {Array.from({ length: n }).map((_, j) => (
          <div key={j} className="h-[8px] rounded-[2px] bg-rose-ink/60" />
        ))}
      </div>
    ))}
  </div>
)
const InventoryArt = (
  <div className="grid grid-cols-3 gap-1">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className="h-[16px] w-[22px] rounded-[3px] border border-blush-300 bg-blush-50" />
    ))}
  </div>
)

export function AuditFlow() {
  return (
    <figure className={panel}>
      <Kicker className="mb-3">How the audit worked</Kicker>
      <div className="mx-auto flex max-w-[38rem] flex-col items-center">
        <Node title="1,300+ Storyblok pages" text="Every page, not a sample." art={PagesArt} />
        <Down />
        <Node title="Automated component audit script" text="Reads each page and counts the components on it." art={ScriptArt} tone="accent" />
        <Fork />
        <div className="grid w-full grid-cols-2 gap-2.5 sm:gap-3">
          <Node stack title="Site-wide usage totals" text="How often each component is used across the site." art={TotalsArt} />
          <Node stack title="Page-level counts" text="Which components each page is built from." art={PageCountsArt} />
        </div>
        <Fork merge />
        <Node title="Component inventory" text="Read alongside the heuristic findings and author interviews." art={InventoryArt} />
        <Down />
        <Node title="Evidence-informed recommendations" tone="result" />
      </div>
      <figcaption className="mt-4 text-[13.5px] leading-[1.45] text-graphite-soft">
        Totals answer “how much is this component used?” Page counts answer “what is this page made of?” A schematic, not the script’s real output.
      </figcaption>
    </figure>
  )
}

/* ── Flexible hero ───────────────────────────────────────── p25 ── */

export function FlexibleHero() {
  return (
    <div className="flex flex-col gap-3">
      <FlexibleHeroDemo />
      <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,15rem)_1fr]">
        <Zoomable
          src={flexibleHero}
          alt="Original flexible hero architecture from the report: base hero text-only, base hero plus media, plus email capture, plus callout cards, and a fully flexible hero, annotated “Guardrail: not all hero options can be enabled simultaneously”"
          frameClassName="border border-blush-200 bg-white"
        />
        <p className="text-[14px] leading-[1.5] text-graphite-soft">The original architecture page from my report, with its five documented variants.</p>
      </div>
    </div>
  )
}

/* ── All recommendations (final matrix, p39) ─────────────────────── */

const RECS = [
  { name: 'Text-only hero', problem: 'A simple page intro without the forced visual.', status: 'Proceed', risk: 1, wcag: 'Strong heading hierarchy', img: recTextHero },
  { name: 'Hero with optional media', problem: 'Add media to a text-first hero without a fixed layout.', status: 'Proceed with guardrails', risk: 2, wcag: 'Alt text and captions', img: recHeroMedia },
  { name: 'Slim promo callout', problem: 'Asset callouts took the full screen on smaller monitors.', status: 'Proceed', risk: 1, wcag: 'Colour contrast', img: recSlim },
  { name: 'Email hero with image option', problem: 'The email hero only supported video.', status: 'Validate further', risk: 2, wcag: 'Accessible forms', img: recEmail },
  { name: 'Tabbed callout with images', problem: 'Requested for walkthroughs, but tabs couldn’t show images.', status: 'Proceed', risk: 1, wcag: 'Keyboard-accessible tabs', img: recTabbed },
  { name: 'Card formatting controls', problem: 'Bullets and structure inside cards.', status: 'Proceed', risk: 1, wcag: 'Semantic lists', img: recCards },
  { name: 'Company timeline', problem: 'Exploratory: telling the move from phones to security software. Not requested by participants.', status: 'Exploratory concept', risk: 3, wcag: 'Animation considerations', img: timelineConcept },
]
const RISK = ['', 'Low', 'Medium-high', 'High']

export function Recommendations() {
  return (
    <figure className="flex flex-col gap-2">
      <Kicker>Every recommendation, with status and risk from my final evaluation matrix</Kicker>
      <ul className="flex flex-col divide-y divide-blush-100 rounded-[14px] border border-blush-200">
        {RECS.map((r) => (
          <li key={r.name} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 p-3 sm:grid-cols-[8.5rem_1fr_auto] sm:gap-5">
            <Zoomable src={r.img} alt={`${r.name}: proposed component design`} aspect="16 / 10" frameClassName="border border-blush-200 bg-white" imgClassName="p-1" />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-snug text-graphite">{r.name}</p>
              <p className="mt-0.5 text-[13.5px] leading-snug text-graphite">{r.problem}</p>
              <p className="mt-0.5 text-[13px] text-graphite-soft">WCAG: {r.wcag}</p>
            </div>
            <dl className="col-span-2 flex gap-5 text-[13px] sm:col-span-1 sm:w-44 sm:flex-col sm:gap-1">
              <div>
                <dt className="sr-only">Status</dt>
                <dd className="font-medium text-graphite">{r.status}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="text-graphite-soft">Risk</dt>
                <dd className="flex items-center gap-1.5 text-graphite">
                  <span aria-hidden="true" className="flex gap-0.5">
                    {[1, 2, 3].map((i) => (
                      <span key={i} className={cn('h-1.5 w-3 rounded-full', i <= r.risk ? 'bg-rose-ink' : 'bg-blush-200')} />
                    ))}
                  </span>
                  {RISK[r.risk]}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </figure>
  )
}

/* ── Outcome ─────────────────────────────────────────────────── p41 ── */

export function Deliverables() {
  const cols = [
    {
      title: 'Handed over',
      items: [
        'A 43-slide evaluation report, presented to stakeholders',
        'Proposed components in Figma, desktop and mobile, in the existing themes',
        'An evaluation matrix with status, risk and accessibility notes for each recommendation',
        'The component audit and its usage counts',
      ],
    },
    {
      title: 'Next steps',
      items: [
        'Implementation is decided by BlackBerry’s web team, based on its resources and priorities',
        'I recommended testing the proposed components with users before building them',
      ],
    },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr] sm:gap-6">
      {cols.map((c) => (
        <div key={c.title} className="border-t-2 border-rose-ink/60 pt-3">
          <p className="font-serif-soft text-[1.125rem] font-[560] text-graphite">{c.title}</p>
          <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 marker:text-blush-300">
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
