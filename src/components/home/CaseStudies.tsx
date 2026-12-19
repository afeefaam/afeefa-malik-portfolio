import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { homeCaseStudies, moreWork, type HomeCaseStudy, type MoreWorkItem } from '../../data/homeCaseStudies'
import { cn } from '../../lib/cn'
import { CaseHacksCover } from '../case-study/custom/CaseHacksBlocks'
import { Bounded } from './Bounded'
import { ArrowRightMark, ExternalLinkMark } from './icons'

/**
 * Selected work: three featured case studies, then a compact "More work"
 * list.
 *
 *   BlackBerry           featured: wide preview + text side by side
 *   Close the Curtains   ┐ two-up, same frame ratio and text anatomy
 *   [case]Hacks          ┘
 *   More work            small rows (Setlist, Markaz, marketing portfolio)
 *
 * One card anatomy everywhere (type of work, title, distinction, a short
 * description, one action) so the image does the heavy lifting. The whole
 * card is clickable via a stretched link named after the project.
 */
export function CaseStudies() {
  const [featured, ...pair] = homeCaseStudies

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-14 pb-2 sm:pb-4">
      <Bounded>
        <div className="flex flex-col gap-1 border-t border-blush-200 pt-7 sm:pt-10 lg:flex-row lg:items-baseline lg:justify-between">
          <h2 id="work-title" className="font-serif-soft text-[1.875rem] font-[560] leading-tight tracking-[-0.015em] text-rose-ink sm:text-[2.75rem]">
            Selected work
          </h2>
          <p className="hidden text-[15px] text-graphite-soft sm:block">Product design, UX research &amp; interaction design</p>
        </div>

        {/* Row gap is 0 from sm up: the pair's subgrid rows would otherwise
            inherit it between label, title and description. */}
        <ul className="mt-6 grid gap-x-10 gap-y-10 sm:mt-9 sm:grid-cols-2 sm:gap-y-0 lg:gap-x-12">
          <li className="sm:col-span-2 sm:mb-12 lg:mb-14">
            <ProjectCard study={featured} layout="featured" />
          </li>
          {/* The pair shares row tracks (subgrid), so labels, titles,
              descriptions and links line up even when only one has an award. */}
          {pair.map((study) => (
            <li key={study.title} className="sm:row-span-6 sm:grid sm:grid-rows-subgrid sm:gap-y-0">
              <ProjectCard study={study} layout="stacked" />
            </li>
          ))}
        </ul>

        <MoreWork />
      </Bounded>
    </section>
  )
}

type Layout = 'featured' | 'stacked'

// Whole-card focus ring: the stretched link drops its own outline and the
// card draws one around everything it covers.
const cardFocus =
  'rounded-[14px] has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-[6px] has-[a:focus-visible]:outline-rose-ink'

function ProjectCard({ study, layout }: { study: HomeCaseStudy; layout: Layout }) {
  const actionClass =
    'inline-flex min-h-11 items-center gap-1.5 rounded-sm text-[15px] font-medium text-rose-ink underline decoration-rose-ink/35 decoration-[1.5px] underline-offset-[5px] transition-colors group-hover:decoration-rose-ink focus-visible:outline-none after:absolute after:inset-0 after:content-[""]'

  const media = (
    <MediaFrame ratio={layout === 'stacked' ? '4 / 3' : '16 / 10'}>
      <Preview study={study} />
    </MediaFrame>
  )

  const areas = (
    <p className="text-[13px] text-graphite-soft sm:text-[13.5px]">
      <span className="sr-only">Type of work: </span>
      {study.areas.join(' · ')}
    </p>
  )
  const title = (
    <h3
      className={cn(
        'mt-1.5 font-serif-soft font-[560] tracking-[-0.01em] text-rose-ink',
        // leading after the size: tailwind-merge drops a leading-* that precedes a font-size class
        layout === 'featured'
          ? 'text-[1.625rem] leading-[1.12] sm:text-[2.25rem] sm:leading-[1.08]'
          : 'text-[1.5rem] leading-[1.15] sm:text-[1.75rem] sm:leading-[1.12]',
      )}
    >
      {study.title}
    </h3>
  )
  const achievement = study.achievement ? (
    <p className="mt-2 flex items-start gap-1.5 text-[14px] font-medium leading-snug text-graphite sm:text-[15px]">
      <AwardMark />
      {study.achievement}
    </p>
  ) : (
    // Holds the award row open in the two-up, so descriptions stay aligned.
    <span aria-hidden="true" className="hidden sm:block" />
  )
  const description = <p className="mt-2.5 max-w-[38rem] text-base leading-[1.55] text-graphite">{study.description}</p>
  const action = (
    <div className="mt-1.5">
      <Link to={study.to} className={actionClass}>
        {study.cta}
        <span className="sr-only">: {study.name}</span>
        <ArrowRightMark className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </Link>
    </div>
  )

  if (layout === 'stacked') {
    return (
      <article className={cn('group relative flex flex-col items-start sm:row-span-6 sm:grid sm:grid-rows-subgrid sm:gap-y-0', cardFocus)}>
        <div className="mb-4 w-full sm:mb-5">{media}</div>
        {areas}
        {title}
        {achievement}
        {description}
        {action}
      </article>
    )
  }

  return (
    <article className={cn('group relative grid items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-12', cardFocus)}>
      <div className="lg:col-span-7">{media}</div>
      <div className="flex flex-col items-start lg:col-span-5">
        {areas}
        {title}
        {study.achievement && achievement}
        {description}
        {action}
      </div>
    </article>
  )
}

/**
 * The fixed-ratio frame every project preview sits in. Today it holds a
 * cover; later the same frame can hold a muted product walkthrough
 * (<video> with the cover as its poster) without any layout shift.
 */
function MediaFrame({ ratio, children }: { ratio: string; children: ReactNode }) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[12px] border border-blush-200 bg-blush-50 transition-[box-shadow,border-color] duration-300 group-hover:border-blush-300 group-hover:shadow-[0_22px_44px_-28px_rgba(120,50,50,0.45)] sm:rounded-[14px]"
      style={{ aspectRatio: ratio }}
    >
      {children}
    </div>
  )
}

const zoom =
  'absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100'

function Preview({ study }: { study: HomeCaseStudy }) {
  const { cover } = study
  if (cover.kind === 'casehacks') {
    return (
      <div role="img" aria-label={cover.alt} className={zoom}>
        <CaseHacksCover variant="card" />
      </div>
    )
  }
  return (
    <img
      src={cover.image.src ?? undefined}
      alt={cover.image.alt}
      loading="lazy"
      decoding="async"
      className={cn(zoom, 'h-full w-full object-cover')}
      style={cover.position ? { objectPosition: cover.position } : undefined}
    />
  )
}

/* ── More work ───────────────────────────────────────────────────── */

/**
 * Three compact rows on phones (thumbnail beside text), three columns from
 * md. In columns each card is a subgrid over the same five rows (thumbnail,
 * type, title, description, award), so titles and descriptions start at the
 * same height whatever the content above them.
 */
function MoreWork() {
  return (
    <section aria-labelledby="more-work-title" className="mt-12 sm:mt-14">
      <h3 id="more-work-title" className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-graphite-soft">
        More work
      </h3>
      <ul className="mt-3 grid border-t border-blush-200 md:grid-cols-3 md:gap-x-8 md:gap-y-0 lg:gap-x-10">
        {moreWork.map((item) => (
          <li key={item.name} className="border-b border-blush-200 md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-0 md:border-b-0">
            <MoreWorkCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function MoreWorkCard({ item }: { item: MoreWorkItem }) {
  const linkClass =
    'font-serif-soft text-[1.25rem] font-[560] leading-tight text-rose-ink underline decoration-transparent decoration-[1.5px] underline-offset-[5px] transition-colors group-hover:decoration-rose-ink/50 focus-visible:outline-none after:absolute after:inset-0 after:content-[""]'
  const text = 'col-start-2 md:col-start-1'
  return (
    <article
      className={cn(
        'group relative my-4 grid grid-cols-[5.5rem_minmax(0,1fr)] content-start gap-x-4 sm:grid-cols-[8rem_minmax(0,1fr)] md:row-span-5 md:my-5 md:grid-cols-1 md:grid-rows-subgrid md:gap-y-0',
        'rounded-[10px] has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-rose-ink',
      )}
    >
      <div className="relative row-span-4 aspect-[4/3] w-full self-start overflow-hidden rounded-[8px] border border-blush-200 bg-blush-50 transition-colors group-hover:border-blush-300 md:row-span-1 md:mb-3.5 md:max-w-[17rem]">
        <img
          src={item.thumb.src}
          alt={item.thumb.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={item.thumb.position ? { objectPosition: item.thumb.position } : undefined}
        />
      </div>
      <p className={cn(text, 'text-[12.5px] leading-snug text-graphite-soft')}>{item.type}</p>
      <h4 className={cn(text, 'mt-0.5')}>
        {item.external ? (
          <a href={item.to} target="_blank" rel="noopener noreferrer" className={cn(linkClass, 'inline-flex items-center gap-1.5')}>
            {item.name}
            <ExternalLinkMark className="h-4 w-4 shrink-0" />
            <span className="sr-only">(opens Canva in a new tab)</span>
          </a>
        ) : (
          <Link to={item.to} className={linkClass}>
            {item.name}
          </Link>
        )}
      </h4>
      <p className={cn(text, 'mt-1 max-w-[22rem] text-[14px] leading-[1.5] text-graphite')}>{item.description}</p>
      {item.achievement && (
        <p className={cn(text, 'mt-1.5 flex items-start gap-1.5 text-[13px] font-medium leading-snug text-rose-ink')}>
          <AwardMark className="h-3.5 w-3.5" />
          <span>
            {item.achievement.split(' · ').map((part, i) => (
              <Fragment key={part}>
                {i > 0 && ' · '}
                <span className="whitespace-nowrap">{part}</span>
              </Fragment>
            ))}
          </span>
        </p>
      )}
    </article>
  )
}

function AwardMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn('mt-[2px] shrink-0 text-rose-ink', className)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10" cy="7.5" r="5" />
      <path d="m7 11.6-1.4 6 4.4-2.3 4.4 2.3-1.4-6" />
    </svg>
  )
}
