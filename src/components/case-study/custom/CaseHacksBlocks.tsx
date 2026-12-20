import type { ReactNode } from 'react'
import { cn } from '../../../lib/cn'
import { Zoomable } from '../Zoomable'
import logoReversed from '../../../assets/images/casehacks/logo-reversed-espresso.webp'
import architectureTree from '../../../assets/images/casehacks/architecture-tree.webp'
import logoVariants from '../../../assets/images/casehacks/logo-variants.webp'
import typeHierarchy from '../../../assets/images/casehacks/type-hierarchy.webp'
import graphicElements from '../../../assets/images/casehacks/graphic-elements.webp'
import socialFeed from '../../../assets/images/casehacks/social-feed.webp'
import sponsor from '../../../assets/images/casehacks/sponsor.webp'
import caseyCanonical from '../../../assets/images/casehacks/casey-canonical.png'
import poseLaptop from '../../../assets/images/casehacks/pose-laptop.png'
import posePoint from '../../../assets/images/casehacks/pose-point.png'
import poseCheer from '../../../assets/images/casehacks/pose-cheer.png'
import poseTeach from '../../../assets/images/casehacks/pose-teach.png'
import fbTitle from '../../../assets/images/casehacks/firstbuild-title.webp'
import fbSponsors from '../../../assets/images/casehacks/firstbuild-sponsors.webp'
import fbHacking from '../../../assets/images/casehacks/firstbuild-hacking-begins.webp'
import fbDeadline from '../../../assets/images/casehacks/firstbuild-deadline.webp'
import fbFirstPlace from '../../../assets/images/casehacks/firstbuild-first-place.webp'
import fbThanks from '../../../assets/images/casehacks/firstbuild-thank-you.webp'
import fbCertificate from '../../../assets/images/casehacks/firstbuild-certificate.webp'
import portalWorld from '../../../assets/images/casehacks/portal-world.webp'
import portalSchedule from '../../../assets/images/casehacks/portal-schedule.webp'
import portalProfile from '../../../assets/images/casehacks/portal-profile.webp'

/*
 * [case]Hacks case study visuals. Sources: the Master Brand Guidelines
 * (v1.0), the First Build ceremony slides and certificate, and screenshots
 * of the hacker portal (built by the platform team, not by Afeefa).
 * Project artifacts keep the brand's own palette (gold, espresso, purple,
 * cream). Casey and the sprites are shown at native or exactly half size
 * with crisp scaling, as the guide requires; never smoothed or recoloured.
 */

const CH = { gold: '#FFB901', espresso: '#52443C', purple: '#8571B6', cream: '#F6F4ED', navy: '#222459' }

const sprites = import.meta.glob<string>('../../../assets/images/casehacks/sprite-*.png', { eager: true, import: 'default' })
const sprite = (id: number) => sprites[`../../../assets/images/casehacks/sprite-${id}.png`]

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-[14px] p-4 text-[#52443C] sm:p-5', className)} style={{ backgroundColor: CH.cream }}>
      {children}
    </div>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#52443C]/80">{children}</p>
}

/* ── Cover (case study banner and homepage card) ───────────────── p1 ── */

export function CaseHacksCover({ variant = 'banner' }: { variant?: 'banner' | 'card' }) {
  const card = variant === 'card'
  return (
    <div
      aria-hidden="true"
      className={cn('absolute inset-0 flex items-center justify-between overflow-hidden', card ? 'gap-2 px-[7%]' : 'gap-4 px-6 sm:px-12')}
      style={{ backgroundColor: '#4f443c' }}
    >
      <div className={cn('flex min-w-0 flex-col', card ? 'w-[58%] gap-[6%]' : 'gap-3 sm:gap-5')}>
        <p className={cn('font-bold uppercase tracking-[0.16em] text-white/75', card ? 'text-[clamp(8px,1.6vw,11px)]' : 'text-[10.5px] sm:text-[12px]')}>Brand system</p>
        <img src={logoReversed} alt="" className={cn('h-auto', card ? 'w-full' : 'w-[min(26rem,62vw)]')} />
        <p className={cn('font-semibold text-white/85', card ? 'text-[clamp(10px,1.9vw,14px)]' : 'text-[13px] sm:text-base')}>
          <span style={{ color: CH.gold }}>[</span>Business Brains<span style={{ color: CH.gold }}>]</span> + Hacker Gains
        </p>
      </div>
      <img src={caseyCanonical} alt="" width={451} height={683} className={cn('w-auto shrink-0 self-end [image-rendering:pixelated]', card ? 'h-[84%]' : 'h-[78%]')} />
    </div>
  )
}

/* ── Overview: my role, stated once ──────────────────────────────── */

export function Role() {
  const items = [
    'Lead a team of three designers and set the creative direction',
    'Developed the 31-page master brand guide',
    'Expanded Casey’s visual system with additional poses and a defined role in the brand',
    'Designed the First Build ceremony slides and award certificates in Canva',
    'Developing the flagship event’s identity, and reviewed the hacker portal built by the platform team',
  ]
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2.5 text-[15.5px] leading-[1.5] text-graphite">
          <span aria-hidden="true" className="font-bold" style={{ color: CH.espresso }}>
            [
          </span>
          {i}
        </li>
      ))}
    </ul>
  )
}

/* ── How the pieces relate: status and ownership ─────────────────────── */

const LANDSCAPE = [
  { name: '[case]Hacks', kind: 'Master brand', text: 'The permanent identity behind every event, workshop and partnership.', status: 'Recently developed', owner: 'Guidelines by me' },
  { name: 'First Build', kind: 'Previous event', text: 'Its own event look, built around Casey before the master guidelines existed.', status: 'Completed', owner: 'Slides and certificates by me' },
  { name: 'The Valley', kind: 'Upcoming flagship', text: 'The next flagship competition’s creative world: a cozy RPG village.', status: 'In development', owner: 'Guidelines by me' },
  { name: 'Hacker portal', kind: 'Existing digital experience', text: 'The event platform. Its pixel-art world inspires The Valley’s identity.', status: 'Existing platform', owner: 'By the platform team' },
]

export function Landscape() {
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {LANDSCAPE.map((l) => (
        <li key={l.name} className="flex flex-col rounded-[12px] border border-[#52443C]/15 bg-white p-3.5 text-[#52443C]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#52443C]/70">{l.kind}</p>
          <p className="mt-0.5 font-serif-soft text-[1.1875rem] font-[560] leading-tight text-graphite">{l.name}</p>
          <p className="mt-1 flex-1 text-[14px] leading-[1.5] text-graphite">{l.text}</p>
          <dl className="mt-2.5 flex flex-wrap gap-1.5 text-[12.5px]">
            <div className="rounded-full px-2.5 py-0.5 font-semibold" style={{ backgroundColor: CH.cream }}>
              <dt className="sr-only">Status</dt>
              <dd>{l.status}</dd>
            </div>
            <div className="rounded-full border border-[#52443C]/20 px-2.5 py-0.5">
              <dt className="sr-only">Ownership</dt>
              <dd>{l.owner}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  )
}

/* ── Brand architecture ─────────────────────────────────────────── p4 ── */

export function Architecture() {
  const stays = ['Logo', 'Three core colours', 'Casey’s design', 'Logo typefaces', 'Voice']
  const changes = ['Illustration world', 'Supporting palette', 'Display typeface', 'Campaign line', 'Layouts']
  const list = (title: string, items: string[], dot: string) => (
    <div>
      <Kicker>{title}</Kicker>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[13.5px]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: dot }} />
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="flex flex-col gap-3">
      <Panel className="grid items-center gap-5 md:grid-cols-[1.15fr_1fr]">
        <Zoomable
          src={architectureTree}
          alt="Brand architecture: the permanent [case]Hacks master brand above three branches. Flagship competition: annual, with its own creative world, currently The Valley, a cozy RPG village. Workshops and talks: year-round, master brand only. Community and partners: socials, recruitment and sponsor relations on the master brand."
          frameClassName="bg-[#F6F4ED]"
        />
        <div className="flex flex-col gap-4">
          {list('Stays the same every year', stays, CH.espresso)}
          {list('Can change per event', changes, CH.gold)}
        </div>
      </Panel>
      <blockquote className="rounded-[12px] px-4 py-3 text-[15px] font-semibold leading-snug text-white" style={{ backgroundColor: CH.espresso }}>
        <span style={{ color: CH.gold }}>The test:</span> cover the event artwork. If the piece still clearly reads as [case]Hacks, the architecture is working.
      </blockquote>
    </div>
  )
}

/* ── Visual system (curated) ──────────────────────────────── p6–p20 ── */

export function LogoSystem() {
  return (
    <Panel className="p-2.5 sm:p-3">
      <Zoomable
        src={logoVariants}
        alt="The [case]Hacks logo in full colour on white and cream, reversed on espresso and navy, black mono, white mono on black and on Case Purple, and espresso mono on gold"
        caption="One logo, a version for every ground: full colour on light, reversed with gold brackets on dark, mono when there's one colour."
      />
    </Panel>
  )
}

const PRIMARY = [
  { name: 'Bracket Gold', hex: '#FFB901', role: 'Brackets, highlights, CTAs on dark', dark: false },
  { name: 'Espresso', hex: '#52443C', role: 'Text and dark backgrounds', dark: true },
  { name: 'Case Purple', hex: '#8571B6', role: 'Section colour, large headlines', dark: true },
]
const SUPPORTING = ['#F6F4ED', '#222459', '#513520', '#9A593B', '#C7890A', '#E6C845', '#B9AFCE', '#C47E8B']
// Ratios as published in the guide, each re-checked with the WCAG 2.1 formula.
const RULES = [
  { fg: CH.espresso, bg: CH.cream, label: 'Espresso on Cream', ratio: '8.48:1', use: 'Any text' },
  { fg: '#FFFFFF', bg: CH.purple, label: 'White on Purple', ratio: '4.17:1', use: 'Large text only' },
  { fg: CH.gold, bg: '#FFFFFF', label: 'Gold on White', ratio: '1.72:1', use: 'Never text' },
]

export function ColourSystem() {
  return (
    <Panel className="flex flex-col gap-4">
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {PRIMARY.map((c) => (
          <li key={c.hex} className="overflow-hidden rounded-[10px] bg-white">
            <div className="flex h-16 items-end p-2.5 sm:h-24" style={{ backgroundColor: c.hex }}>
              <span className={cn('text-[12px] font-bold sm:text-[13px]', c.dark ? 'text-white' : 'text-[#52443C]')}>{c.name}</span>
            </div>
            <div className="p-2.5 text-[12px] leading-snug sm:text-[12.5px]">
              <p className="font-semibold tabular-nums">{c.hex}</p>
              <p className="mt-0.5 hidden opacity-85 sm:block">{c.role}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <p className="shrink-0 text-[12.5px] font-semibold">Supporting, from Casey and the sprites</p>
        <ul aria-hidden="true" className="flex flex-1 overflow-hidden rounded-[6px] ring-1 ring-[#52443C]/15">
          {SUPPORTING.map((hex) => (
            <li key={hex} className="h-6 flex-1" style={{ backgroundColor: hex }} />
          ))}
        </ul>
      </div>
      <ul className="grid gap-2 sm:grid-cols-3">
        {RULES.map((p) => (
          <li key={p.label} className="flex items-center gap-3 rounded-[10px] bg-white p-2">
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] text-[1.0625rem] font-bold" style={{ color: p.fg, backgroundColor: p.bg, boxShadow: 'inset 0 0 0 1px rgba(82,68,60,.12)' }}>
              Aa
            </span>
            <span className="text-[12.5px] leading-snug">
              <span className="block font-semibold">{p.label}</span>
              <span className="tabular-nums">{p.ratio}</span> · {p.use}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-[13.5px] leading-[1.45]">Every colour has a job. Contrast decides where it can be used: purple only for headlines of 24px and up, gold only as an accent.</p>
    </Panel>
  )
}

export function TypeAndElements() {
  return (
    <div className="grid gap-3 md:grid-cols-[1.25fr_1fr]">
      <Panel className="p-2.5 sm:p-3">
        <Zoomable src={typeHierarchy} alt="Digital type scale from H1 72/76 to label 14, with two pairings: headline plus body, and label plus headline plus sprite" caption="Type built from the logo’s two typefaces, on a 1.33 scale. Sentence case, capitals only for labels." />
      </Panel>
      <Panel className="p-2.5 sm:p-3">
        <Zoomable src={graphicElements} alt="Graphic elements: brackets framing a key word, the lid from the logo used as a section marker, pixel sparkles, a gold star, a doodle line and sprite stickers" caption="A small kit taken from the logo itself. No more than three motifs per layout." />
      </Panel>
    </div>
  )
}

/* ── Casey ─────────────────────────────────────────────── p23–p25 ── */

// One representative sprite from each group of the library (half size, crisp).
const SAMPLER: [number, number, number, string][] = [
  [2344, 176, 162, 'Work & build'],
  [2364, 225, 150, 'Present & teach'],
  [2381, 175, 147, 'Think & ask'],
  [2395, 203, 203, 'Celebrate & win'],
  [2409, 160, 157, 'Relax & community'],
  [2426, 182, 111, 'Faces & objects'],
]

export function CaseyAndSprites() {
  return (
    <Panel className="grid items-end gap-5 sm:grid-cols-[auto_1fr] sm:gap-8">
      <div className="flex justify-center">
        <img src={caseyCanonical} alt="Casey, the [case]Hacks mascot: a pixel-art feathered professional in a navy suit, gold tie and lavender glasses" width={225} height={341} className="h-auto w-[150px] [image-rendering:pixelated] sm:w-[225px]" />
      </div>
      <div className="flex flex-col gap-4">
        <ul className="flex flex-wrap items-end gap-3 sm:gap-4" aria-label="Casey in four poses">
          <li><img src={poseLaptop} alt="Casey working at a laptop" width={132} height={122} className="[image-rendering:pixelated]" /></li>
          <li><img src={posePoint} alt="Casey pointing" width={115} height={149} className="[image-rendering:pixelated]" /></li>
          <li><img src={poseCheer} alt="Casey cheering with a medal" width={152} height={152} className="[image-rendering:pixelated]" /></li>
          <li><img src={poseTeach} alt="Casey teaching with a pointer" width={145} height={97} className="[image-rendering:pixelated]" /></li>
        </ul>
        <div>
          <Kicker>Sprite library, organized by moment</Kicker>
          <ul className="mt-2 flex flex-wrap items-end gap-3">
            {SAMPLER.map(([id, w, h, group]) => (
              <li key={id} className="flex flex-col items-center gap-1">
                <img src={sprite(id)} alt="" width={Math.round(w / 2)} height={Math.round(h / 2)} loading="lazy" className="[image-rendering:pixelated]" />
                <span className="text-[11.5px] font-semibold">{group}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-[13.5px] leading-[1.45]">The rules keep Casey recognizable: always the suit, tie and glasses, scaled by whole numbers only, and never redrawn or recoloured.</p>
      </div>
    </Panel>
  )
}

/* ── Templates in the guide ─────────────────────────────── p27, p29 ── */

export function Applications() {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_1.45fr]">
      <Panel className="p-2.5 sm:p-3">
        <Zoomable src={socialFeed} alt="Instagram feed templates from the guide: launch, stat, photo collage, quote, reaction and carousel cover posts on alternating espresso, purple, gold and navy grounds" caption="Feed templates: one loud headline, one bracketed word, one or two sprites." />
      </Panel>
      <Panel className="p-2.5 sm:p-3">
        <Zoomable src={sponsor} alt="Sponsor-facing templates from the guide: a sponsor one-pager, a 16:9 sponsorship title slide on espresso with Casey, an email signature and a LinkedIn banner" caption="Sponsor templates: logo at full prominence, one sprite at most." />
      </Panel>
    </div>
  )
}

/* ── First Build: completed event design ────────────────────────────── */

const FB_SUPPORT = [
  { src: fbSponsors, alt: 'First Build slide “Our sponsors” with the MLH, Cloudflare, Lovable and backboard.io logos over the pixel-art meadow', caption: 'Sponsor recognition' },
  { src: fbHacking, alt: 'First Build slide “Hacking begins!” with Casey typing at a desk', caption: 'Announcements' },
  { src: fbDeadline, alt: 'First Build slide “Submission deadline reminder” with Casey running with a laptop', caption: 'Reminders' },
  { src: fbThanks, alt: 'First Build closing slide “Thank you for attending!” with Casey waving', caption: 'Closing ceremony' },
]

export function FirstBuild() {
  return (
    <div className="flex flex-col gap-3">
      <Zoomable
        src={fbTitle}
        alt="First Build title slide: “[case]Hacks presents First Build. Build, create, and collaborate” on a pixel-art sky and meadow, with Casey at a laptop and Casey holding a trophy, dated Saturday, November 21, 2026, at Wilfrid Laurier University"
        caption="Opening ceremony title slide, designed in Canva. Every slide shares the sky, the meadow and Casey, so the deck reads as one event."
        frameClassName="bg-[#3b8fd9]"
      />
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {FB_SUPPORT.map((f) => (
          <li key={f.caption}>
            <Zoomable src={f.src} alt={f.alt} caption={f.caption} aspect="16 / 9" frameClassName="bg-[#3b8fd9]" />
          </li>
        ))}
      </ul>
      <div className="grid items-start gap-2.5 sm:grid-cols-2 sm:gap-3">
        <Zoomable
          src={fbFirstPlace}
          alt="First Build awards slide “Best build, 1st place” with Casey raising a trophy"
          caption="Awards slide"
          aspect="16 / 9"
          frameClassName="bg-[#3b8fd9]"
          pixelated
        />
        <Zoomable
          src={fbCertificate}
          alt="Certificate of Achievement for Best Project at [case]HACKS FirstBuild, with pixel hearts, Casey holding a trophy, and Cloudflare, backboard.io and Lovable as supporters. The recipient line is blank."
          caption="Best Project certificate, designed in Canva in the same pixel-art world as the slides"
          aspect="16 / 9"
          frameClassName="bg-white border border-blush-200"
          pixelated
        />
      </div>
    </div>
  )
}

/* ── The Valley: identity inspired by the existing portal ───────────── */

export function Valley() {
  const credit = 'Existing hacker portal, developed by the platform team.'
  return (
    <figure className="flex flex-col gap-2.5">
      <Zoomable
        src={portalWorld}
        alt="The hacker portal’s main pixel-art world: a village square with a fountain, a judging stage with bunting and a trophy, a schedule board and a striped check-in stall, surrounded by forest"
        frameClassName="bg-[#4f7a2a]"
      />
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <Zoomable
          src={portalSchedule}
          alt="The portal’s schedule window, styled as a wooden board with event cards for breakfast, the opening ceremony and hacking begins"
          caption="Schedule"
          frameClassName="bg-[#2e4a1c]"
          pixelated
        />
        <Zoomable
          src={portalProfile}
          alt="The portal’s profile window, styled as a wooden panel with a sample hacker profile, team name and join code"
          caption="Profile"
          frameClassName="bg-[#2e4a1c]"
          pixelated
        />
      </div>
      <figcaption className="text-[13.5px] leading-[1.45] text-graphite-soft">{credit}</figcaption>
    </figure>
  )
}

/* ── Leadership: who I lead and who I work with ─────────────────────── */

const PARTNERS = ['Two project managers', 'Two co-presidents', 'The marketing team', 'The platform lead']

export function Leadership() {
  return (
    <Panel className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] sm:gap-5">
      <div className="flex flex-col justify-center gap-1 rounded-[12px] px-4 py-4 text-white sm:px-5" style={{ backgroundColor: CH.espresso }}>
        <p className="text-[12px] font-bold uppercase tracking-[0.12em]" style={{ color: CH.gold }}>
          I lead
        </p>
        <p className="font-serif-soft text-[1.5rem] font-[560] leading-tight sm:text-[1.75rem]">Three designers</p>
      </div>
      <div>
        <Kicker>I work closely with</Kicker>
        <ul className="mt-2 grid gap-2 min-[420px]:grid-cols-2">
          {PARTNERS.map((p) => (
            <li key={p} className="rounded-[10px] bg-white px-3 py-2.5 text-[14.5px] font-semibold leading-snug">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )
}

/* ── Current status ──────────────────────────────────────────────────── */

export function Status() {
  const rows = [
    { name: 'First Build event design', status: 'Completed', text: 'Opening and closing ceremony slides and award certificates, designed in Canva.' },
    { name: 'Master brand guidelines', status: 'Recently developed', text: 'Not yet applied across a full event.' },
    { name: 'The Valley identity', status: 'In development', text: 'Flagship brand guidelines in progress, inspired by the portal’s visual world.' },
  ]
  return (
    <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
      {rows.map((r) => (
        <li key={r.name} className="border-t-2 pt-3" style={{ borderColor: CH.espresso }}>
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#52443C]/80">{r.status}</p>
          <p className="mt-0.5 font-serif-soft text-[1.125rem] font-[560] text-graphite">{r.name}</p>
          <p className="mt-1 text-[14.5px] leading-[1.5] text-graphite">{r.text}</p>
        </li>
      ))}
    </ul>
  )
}
