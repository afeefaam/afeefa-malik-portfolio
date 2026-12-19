import { person } from '../../data/siteContent'
import { Bounded } from './Bounded'

/**
 * Homepage footer: a quiet colophon inside the framed card. The build
 * note is there on purpose: it's a small, honest signal of how the site
 * was made.
 */
export function HomeFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="rounded-b-card">
      <Bounded>
        <div className="h-px w-full bg-blush-200" />
        <div className="flex flex-col items-center justify-between gap-2 py-8 text-center text-[14px] text-graphite-soft sm:flex-row sm:text-left">
          <p>Designed and built by Afeefa Malik.</p>
          <p className="shrink-0">
            © {year} {person.name}
          </p>
        </div>
      </Bounded>
    </footer>
  )
}
