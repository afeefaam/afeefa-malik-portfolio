import { useEffect, useRef, useState } from 'react'
import { hero, RESUME_HREF } from '../../data/siteContent'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { scrollToSection } from '../../lib/scrollToSection'
import heroLoop from '../../assets/images/video-loop-new-updated.mp4'
import forestPoster from '../../assets/images/forest-hero-poster.jpg'
import polaroidPhoto from '../../assets/images/blue_hijab_polaroid.jpg'
import blackberryLogo from '../../assets/images/blackberry-logo-mark.png'
import scotiabankLogo from '../../assets/images/scotiabank-logo-mark.png'

// Trimmed copies of the supplied logos (originals keep their padding).
// Heights are tuned by eye so both read at the same visual weight:
// BlackBerry's mark and descender make it look smaller at equal height.
const COMPANY_LOGOS = [
  { label: 'Previously at', src: blackberryLogo, alt: 'BlackBerry', w: 919, h: 160, height: 'h-[17px] sm:h-[19px]' },
  { label: 'Incoming at', src: scotiabankLogo, alt: 'Scotiabank', w: 1079, h: 160, height: 'h-[14px] sm:h-[16px]' },
]
import { Bounded } from './Bounded'
import { ArrowRightMark, ExternalLinkMark } from './icons'

/**
 * Hero.
 *
 * Desktop: intro text left; on the right the polaroid is the main object,
 * set over a smaller forest panel, so the personal photo leads and the
 * low-resolution loop works as atmosphere rather than as a showcase.
 *
 * Mobile/tablet: the image comes first as a short banner with the polaroid
 * overlapping it, so imagery is on screen immediately and the text block
 * that follows stays compact. (DOM order is text first, for screen readers
 * and search; only the visual order changes.)
 *
 * The forest loop has the old title baked into its left half, so it is only
 * ever shown through `.forest-crop` (right ~47% of the frame). Decorative,
 * paused under reduced motion and when off screen, with its own control.
 */

// "Hi! I'm " + "Afeefa.": the name is set in italic as the one flourish.
const greetingSplit = hero.greeting.lastIndexOf(' ') + 1
const greetingLead = hero.greeting.slice(0, greetingSplit)
const greetingName = hero.greeting.slice(greetingSplit)

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="top" aria-labelledby="hero-title" className="pb-8 pt-4 sm:pt-8 lg:pb-10 lg:pt-12">
      <Bounded className="grid items-center gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14 xl:gap-20">
        <div className="order-2 max-w-[35rem] lg:order-1">
          <h1
            id="hero-title"
            className="font-serif-soft text-[2.5rem] font-[560] leading-[1.02] tracking-[-0.025em] text-rose-ink sm:text-[3.25rem] lg:text-[3.5rem] xl:text-[4.25rem]"
          >
            {greetingLead}
            <em className="font-[500] italic">{greetingName}</em>
          </h1>
          <p className="mt-2 text-balance text-[1.0625rem] font-medium leading-snug text-graphite sm:mt-3 sm:text-[1.1875rem]">
            {hero.role}
          </p>
          <p className="mt-3 max-w-[30rem] text-base leading-[1.6] text-graphite sm:mt-4 sm:text-[1.0625rem]">{hero.intro}</p>

          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2.5 border-t border-blush-200 pt-3.5 sm:mt-6 sm:pt-4">
            {COMPANY_LOGOS.map((c) => (
              <div key={c.label} className="flex items-center gap-2.5">
                <dt className="w-[6.5rem] text-[12px] font-semibold uppercase tracking-[0.12em] text-graphite-soft sm:w-auto">{c.label}</dt>
                <dd className="flex items-center">
                  <img src={c.src} alt={c.alt} width={c.w} height={c.h} className={`${c.height} w-auto`} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('work', reducedMotion)
                window.history.replaceState(null, '', '#work')
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-rose-ink px-5 text-[15px] font-medium text-white transition-colors hover:bg-rose-ink-hover"
            >
              View my work
              <ArrowRightMark className="h-4 w-4 rotate-90" />
            </a>
            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-[15px] font-medium text-rose-ink underline decoration-rose-ink/35 decoration-[1.5px] underline-offset-[5px] transition-colors hover:decoration-rose-ink"
            >
              Resume
              <ExternalLinkMark className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="order-1 w-full max-w-[34rem] lg:order-2 lg:max-w-none">
          <HeroVisual reducedMotion={reducedMotion} />
        </div>
      </Bounded>
    </section>
  )
}

function HeroVisual({ reducedMotion }: { reducedMotion: boolean }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  // The visitor's explicit choice wins over everything else.
  const [userPaused, setUserPaused] = useState<boolean | null>(null)
  const [inView, setInView] = useState(true)
  const paused = userPaused ?? reducedMotion

  useEffect(() => {
    const el = panelRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (paused || !inView) video.pause()
    else video.play().catch(() => {})
  }, [paused, inView])

  return (
    // Percentage padding is relative to width, so the polaroid's overhang
    // below the panel scales with the composition at every size.
    <div className="relative pb-[9%] lg:pb-[13%]">
      {/* Panel aspect stays at or above 1.25 so the crop never reaches the
          baked-in text (see .forest-crop). Wide banner on mobile. */}
      <div
        ref={panelRef}
        className="relative aspect-[2.1] overflow-hidden rounded-[16px] bg-blush-100 lg:ml-auto lg:aspect-[1.28] lg:w-[80%]"
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={forestPoster}
          aria-hidden="true"
          tabIndex={-1}
          className="forest-crop"
        >
          <source src={heroLoop} type="video/mp4" />
        </video>

        <button
          type="button"
          onClick={() => setUserPaused(!paused)}
          aria-label={paused ? 'Play background animation' : 'Pause background animation'}
          className="absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-rose-ink backdrop-blur-sm transition-colors hover:bg-white sm:bottom-3 sm:right-3"
        >
          {paused ? (
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.4-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <rect x="4" y="3" width="2.6" height="10" rx="0.8" />
              <rect x="9.4" y="3" width="2.6" height="10" rx="0.8" />
            </svg>
          )}
        </button>
      </div>

      <img
        src={polaroidPhoto}
        alt="Polaroid photo of Afeefa in a blue dress and patterned hijab"
        width={953}
        height={1146}
        fetchPriority="high"
        className="absolute bottom-0 left-3 h-auto w-[29%] max-w-[160px] -rotate-[4deg] shadow-[0_16px_32px_-16px_rgba(120,50,50,0.5)] lg:left-0 lg:w-[44%] lg:max-w-[230px] lg:-rotate-[3deg]"
      />
    </div>
  )
}
