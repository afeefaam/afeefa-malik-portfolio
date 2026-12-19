import { useEffect, useRef, useState } from 'react'
import type { CaseStudySection } from '../../data/projects.types'
import { useActiveSection } from '../../hooks/useActiveSection'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { scrollToSection } from '../../lib/scrollToSection'

interface CaseStudySectionNavProps {
  sections: CaseStudySection[]
}

// A clicked link "wins" over the scrollspy until the scroll arrives (the
// spy reports the same section) or, as a fallback for the last short
// sections that can't reach the reading line, until this timeout.
const CLICK_OVERRIDE_MS = 1600

/**
 * "On this page" wayfinding — a second filled blush card matching the
 * reference, with a rail down the left edge and a dot marking the active
 * section. Sticky alongside the meta card at lg+; below that it collapses
 * into a native <details> disclosure so it's still reachable without
 * permanently taking up space above the content on a small screen.
 */
export function CaseStudySectionNav({ sections }: CaseStudySectionNavProps) {
  const ids = sections.map((section) => section.type)
  const observedActive = useActiveSection(ids)
  const reducedMotion = usePrefersReducedMotion()

  // The scrollspy only recognizes a section once it nears the vertical
  // center of the viewport, but a click scrolls the section to the top —
  // without this, clicking a link briefly (or, for a short section,
  // permanently) highlights its neighbor instead of the one just clicked.
  const [pendingActive, setPendingActive] = useState<string | null>(null)
  const releaseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const activeId = pendingActive ?? observedActive

  useEffect(() => {
    if (pendingActive && observedActive === pendingActive) {
      window.clearTimeout(releaseTimer.current)
      setPendingActive(null)
    }
  }, [observedActive, pendingActive])

  useEffect(() => () => window.clearTimeout(releaseTimer.current), [])

  if (sections.length === 0) return null

  function goToSection(type: string) {
    setPendingActive(type)
    scrollToSection(type, reducedMotion)
    window.clearTimeout(releaseTimer.current)
    releaseTimer.current = setTimeout(() => setPendingActive(null), CLICK_OVERRIDE_MS)
  }

  const items = sections.map((section) => {
    const isActive = activeId === section.type
    return (
      <li key={section.type} className="relative">
        {isActive && (
          <span aria-hidden="true" className="absolute -left-[17.5px] top-[11px] h-[7px] w-[7px] rounded-full bg-rose-ink" />
        )}
        <a
          href={`#${section.type}`}
          onClick={(e) => {
            e.preventDefault()
            goToSection(section.type)
          }}
          aria-current={isActive ? 'true' : undefined}
          className={`block py-1.5 text-sm transition-colors ${
            isActive ? 'font-semibold text-rose-ink' : 'text-graphite hover:text-rose-ink'
          }`}
        >
          {section.navLabel ?? section.heading}
        </a>
      </li>
    )
  })

  return (
    <>
      <details className="group rounded-2xl border border-blush-200 bg-blush-50 lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-graphite">
          On this page
          <span aria-hidden="true" className="transition-transform duration-200 group-open:rotate-180">
            ↓
          </span>
        </summary>
        <ul className="ml-5 flex flex-col gap-0.5 border-l border-blush-200 py-1 pb-4 pl-4 pr-5">{items}</ul>
      </details>

      <nav aria-label="Case study sections" className="hidden rounded-2xl border border-blush-200 bg-card p-5 lg:block">
        <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-graphite-soft">On this page</span>
        <ul className="mt-3 flex flex-col gap-0.5 border-l border-blush-200 pl-4">{items}</ul>
      </nav>
    </>
  )
}
