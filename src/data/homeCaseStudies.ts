import type { ProjectImage } from './projects.types'
import { marketingPortfolio } from './siteContent'
import setlistScreens from '../assets/images/setlist-final.jpg'
import markazCover from '../assets/images/markaz-cover.jpg'
import marketingCover from '../assets/images/marketing-portfolio-cover.webp'
import blackberryCover from '../assets/images/blackberry/cover-composed.webp'
import ctcCover from '../assets/images/ctc/cover-card.webp'

/**
 * Homepage work, curated to three featured case studies:
 *
 *   BlackBerry           featured, full width
 *   Close the Curtains   ┐ two-up, equal weight
 *   [case]Hacks          ┘
 *
 * then a compact "More work" list (Setlist, Markaz, the marketing
 * portfolio) that stays visually secondary. Card copy lives here so the
 * homepage pitch can be tuned without touching the case study pages.
 */
export interface HomeCaseStudy {
  /** Short project name, used in accessible link names. */
  name: string
  title: string
  description: string
  /** Type of work: one short, quiet line above the title. */
  areas: string[]
  achievement?: string
  to: string
  /** Visible label on the card's primary action. */
  cta: string
  cover:
    | { kind: 'image'; image: ProjectImage; position?: string }
    /** A coded cover (artwork that needs crisp pixel-art scaling, etc.). */
    | { kind: 'casehacks'; alt: string }
}

export const homeCaseStudies: HomeCaseStudy[] = [
  {
    name: 'BlackBerry CMS evaluation',
    title: 'Improving BlackBerry’s CMS experience',
    description:
      'A 10-week evaluation of BlackBerry’s website and the CMS behind it. I interviewed content authors, audited 1,300+ pages with a script and designed flexible components for the gaps.',
    areas: ['Internship', 'Enterprise UX', 'UX research'],
    to: '/work/blackberry',
    cta: 'Read the case study',
    // Composed from the report's own component exports (p40, p25).
    cover: {
      kind: 'image',
      image: {
        src: blackberryCover,
        alt: 'Proposed BlackBerry components on navy: an email capture hero in front, a three-card layout behind it and the text-only hero on mobile in the dark accent theme',
      },
    },
  },
  {
    name: 'Close the Curtains',
    title: 'Close the Curtains',
    description:
      'An opt-in streaming experience that skips sensitive scenes while preserving the story through short AI-generated summaries.',
    areas: ['Hackathon', 'Product design', 'Interaction design'],
    achievement: '1st Place · UmmahHacks Open Innovation Track',
    to: '/work/close-the-curtain',
    cta: 'Read the case study',
    cover: {
      kind: 'image',
      image: {
        src: ctcCover,
        alt: 'Close the Curtains prototype: the extension popup, switched on, beside a video whose red curtains are drawing back as playback resumes',
      },
    },
  },
  {
    name: '[case]Hacks',
    title: '[case]Hacks',
    description:
      'As Design Lead, I developed a master brand system to keep [case]Hacks recognizable across events, while each flagship event gets its own creative world.',
    areas: ['Design leadership', 'Brand systems'],
    to: '/work/casehacks',
    cta: 'Read the case study',
    cover: { kind: 'casehacks', alt: '[case]Hacks logo reversed on espresso, next to Casey, the pixel-art mascot' },
  },
]

/** Secondary work: compact rows, never competing with the featured three. */
export interface MoreWorkItem {
  name: string
  type: string
  description: string
  achievement?: string
  to: string
  external?: boolean
  thumb: { src: string; alt: string; position?: string }
}

export const moreWork: MoreWorkItem[] = [
  {
    name: 'Setlist',
    type: 'Design sprint · Mobile UX',
    description: 'A mobile experience that lets concertgoers participate in live performances through real-time voting.',
    achievement: 'Most Innovative Award · UX Laurier',
    to: '/work/setlist',
    thumb: { src: setlistScreens, alt: 'Three Setlist screens: the home dashboard, the live concert view and the song survey' },
  },
  {
    name: 'Markaz',
    type: 'Volunteer · Landing page',
    description: 'A pre-launch landing page introducing a community-focused platform and encouraging visitors to join its waitlist.',
    to: '/work/markaz',
    thumb: { src: markazCover, alt: 'The Markaz landing page and app screens', position: 'center 52%' },
  },
  {
    name: marketingPortfolio.title,
    type: 'Visual design · Marketing',
    description: 'A collection of social campaigns, event branding, visual design and marketing work.',
    to: marketingPortfolio.href,
    external: true,
    // Original pieces from the marketing portfolio PDF (pp. 8–9 and 7).
    thumb: {
      src: marketingCover,
      alt: 'Three social media designs for the Laurier MSA: a Charity Week merch poster reading “Preorder today”, a Study Session event post and the Green Square Campaign post',
    },
  },
]
