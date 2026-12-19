import type { CSSProperties } from 'react'
import type { Project } from '../../data/projects.types'
import { Bounded } from '../home/Bounded'
import { RevealOnScroll } from '../motion/RevealOnScroll'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { CaseHacksCover } from './custom/CaseHacksBlocks'

interface CaseStudyHeroProps {
  project: Project
}

/**
 * Case study hero: client logo (when there is one), tags, title, one-line
 * description, then a banner. The banner is shallower than it used to be
 * (`heroAspect`, e.g. 2.4:1) so the story starts sooner; on phones it
 * falls back to 3:2 so the artwork isn't a thin strip. `fit: 'contain'`
 * letterboxes artwork on its own background colour instead of cropping it.
 */
export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  // Deliberately not falling back to coverImage.src here: the homepage
  // card crop and the case study's wide banner are rarely the same shot.
  const banner = project.heroImage ?? { ...project.coverImage, src: null }
  const frameStyle = { '--hero-aspect': project.heroAspect ?? '21 / 9', backgroundColor: project.heroBackground } as CSSProperties
  const frame = 'relative aspect-[3/2] w-full overflow-hidden rounded-2xl sm:aspect-[var(--hero-aspect)]'

  return (
    <header className="pb-5 pt-6 sm:pb-8 sm:pt-10">
      <Bounded>
        <RevealOnScroll className="flex max-w-3xl flex-col gap-3">
          {project.clientLogo && (
            <img
              src={project.clientLogo.src}
              alt={project.clientLogo.alt}
              style={{ height: project.clientLogo.height ?? 22 }}
              className="mb-1 w-auto self-start"
            />
          )}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-graphite-soft sm:text-sm">
            {project.tags.map((tag, i) => (
              <span key={tag}>
                {tag}
                {i < project.tags.length - 1 && <span aria-hidden="true" className="ml-2.5 text-blush-300">·</span>}
              </span>
            ))}
            <span aria-hidden="true" className="text-blush-300">·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="text-balance font-serif-soft text-[2.25rem] font-[560] leading-[1.05] tracking-[-0.02em] text-rose-ink sm:text-[3.25rem]">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base leading-[1.55] text-graphite sm:text-lg">{project.tagline}</p>
          {project.award && (
            <p className="mt-1 flex items-start gap-2 text-[14.5px] font-medium leading-snug text-rose-ink sm:text-[15px]">
              <svg viewBox="0 0 20 20" className="mt-[1px] h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                <circle cx="10" cy="7.5" r="5" />
                <path d="m7 11.6-1.4 6 4.4-2.3 4.4 2.3-1.4-6" />
              </svg>
              <span>
                <span className="sr-only">Award: </span>
                {project.award} · {project.year}
              </span>
            </p>
          )}
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className="mt-5 sm:mt-8">
          {project.heroVisual === 'casehacks-cover' ? (
            <div className={frame} style={frameStyle}>
              <CaseHacksCover />
            </div>
          ) : banner.src ? (
            <div className={frame} style={frameStyle}>
              <img
                src={banner.src}
                alt={banner.alt}
                fetchPriority="high"
                className={banner.fit === 'contain' ? 'h-full w-full object-contain' : 'h-full w-full object-cover'}
              />
            </div>
          ) : (
            <ImagePlaceholder alt={banner.alt} tone={banner.tone} radius="xl" aspectRatio="21 / 9" className="shadow-soft" />
          )}
        </RevealOnScroll>
      </Bounded>
    </header>
  )
}
