import { getLenisInstance } from './lenis'

export function scrollToSection(id: string, reducedMotion: boolean) {
  const el = document.getElementById(id)
  if (!el) return

  const lenis = getLenisInstance()
  if (lenis && !reducedMotion) {
    // Absolute target from the real scroll position, not lenis.scrollTo(el):
    // on a direct load of "/#work" the browser's native fragment jump has
    // already moved the page while Lenis still thinks it's at 0, so an
    // element-relative target lands back near the top.
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
    lenis.resize()
    lenis.scrollTo(el.getBoundingClientRect().top + window.scrollY - margin)
    return
  }

  el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
}
