import { useEffect, useState } from 'react'

/**
 * Scrollspy: the active section is the last one whose top has passed a
 * fixed "reading line" a little below the sticky navbar.
 *
 * This replaced an IntersectionObserver version that only compared the
 * entries that had *just changed*, so a short section (e.g. Audit) could
 * stay highlighted while the next, longer one (Designs) filled the screen.
 * Measuring every section's position on scroll is deterministic, cheap for
 * a handful of sections, and also handles the end of the page, where the
 * last short sections can never reach the line.
 */
export function useActiveSection(ids: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    const list = key ? key.split('|') : []
    let raf = 0

    const update = () => {
      raf = 0
      const els = list.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
      if (els.length === 0) return

      const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 82
      // Just below where an anchor jump places a heading (nav + 16px), so a
      // clicked section is always the one that lights up.
      const line = Math.max(navHeight + 48, window.innerHeight * 0.28)

      let current: string | null = null
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id
      }

      const doc = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4
      if (atBottom) {
        const last = els[els.length - 1]
        if (last.getBoundingClientRect().top < window.innerHeight) current = last.id
      }

      setActiveId(current)
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // Late-loading images change section positions without a scroll event.
    const ro = new ResizeObserver(schedule)
    ro.observe(document.body)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
    }
  }, [key])

  return activeId
}
