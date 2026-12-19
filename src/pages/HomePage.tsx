import { AboutMe } from '../components/home/AboutMe'
import { Capabilities } from '../components/home/Capabilities'
import { CaseStudies } from '../components/home/CaseStudies'
import { Contact } from '../components/home/Contact'
import { ExperienceTimeline } from '../components/home/ExperienceTimeline'
import { Hero } from '../components/home/Hero'
import { HomeFooter } from '../components/home/HomeFooter'
import { HomeNav } from '../components/home/HomeNav'
import { PageFrame } from '../components/layout/PageFrame'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useScrollToHash } from '../hooks/useScrollToHash'

/**
 * Homepage: one white framed card on the dusty-pink page. Section order
 * puts the work first: hero, selected work (three featured case studies,
 * then a compact "More work" list that includes the marketing portfolio),
 * experience, skills, about, contact.
 */
export default function HomePage() {
  useDocumentTitle('Afeefa Malik | Product Designer & Computer Science Student')
  useScrollToHash()

  return (
    <PageFrame>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-[15px] focus:font-medium focus:text-rose-ink focus:shadow-soft"
      >
        Skip to main content
      </a>
      <HomeNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <CaseStudies />
        <ExperienceTimeline />
        <Capabilities />
        <AboutMe />
        <Contact />
      </main>
      <HomeFooter />
    </PageFrame>
  )
}
