export type ProjectLinkKind = 'figma' | 'prototype' | 'pdf' | 'github' | 'live' | 'behance'

export interface ProjectLink {
  kind: ProjectLinkKind
  url: string
  label?: string
}

export interface ProjectImage {
  /** null renders an ImagePlaceholder instead of a real <img>. */
  src: string | null
  alt: string
  tone?: 'sage' | 'clay' | 'ink' | 'neutral' | 'lavender'
  /** 'cover' (default) fills the frame and crops. 'contain' shows the whole
   *  image with no cropping, letterboxed on a soft background — use this
   *  when the source aspect ratio doesn't match the frame (e.g. a portrait
   *  phone screenshot in a wide banner slot). */
  fit?: 'cover' | 'contain'
}

export type ContentBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'heading'; text: string; level?: 2 | 3 }
  | {
      kind: 'image'
      image: ProjectImage
      caption?: string
      bleed?: boolean
      /** Constrains width instead of filling the text column.
       *  'sm' (~384px) — small device mockups, mostly decorative.
       *  'md' (~512px) — screenshots with real text/detail worth reading
       *  that would otherwise get cropped-feeling or hard to read at full
       *  column width. */
      size?: 'sm' | 'md'
    }
  | { kind: 'imageGrid'; images: ProjectImage[]; aspectRatio?: string }
  | { kind: 'statGrid'; stats: { value: string; label: string }[] }
  | { kind: 'quote'; text: string; attribution?: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'compare'; before: ProjectImage; after: ProjectImage; beforeLabel?: string; afterLabel?: string }
  /** Key numbers set large, e.g. "10 weeks / heuristic evaluation". */
  | { kind: 'facts'; facts: { value: string; label: string }[] }
  /** Named methods with a one-line explanation each. */
  | { kind: 'methods'; items: { name: string; text: string }[] }
  /** A purpose-built visual block for one case study (see components/case-study/custom). */
  | { kind: 'custom'; id: CustomBlockId }
  /** Private working note: rendered only in local development, never in a
   *  production build. For content that still needs the author's input. */
  | { kind: 'draft'; text: string; items?: string[] }

export type CustomBlockId =
  // BlackBerry
  | 'bb-two-layers'
  | 'bb-methods'
  | 'bb-themes'
  | 'bb-finding-text-hero'
  | 'bb-finding-cards'
  | 'bb-finding-red-x'
  | 'bb-constraints'
  | 'bb-audit-flow'
  | 'bb-flexible-hero'
  | 'bb-recommendations'
  | 'bb-deliverables'
  // Close the Curtains
  | 'ctc-flow'
  | 'ctc-decisions'
  | 'ctc-scope'
  // [case]Hacks
  | 'ch-role'
  | 'ch-architecture'
  | 'ch-logo'
  | 'ch-colour'
  | 'ch-type'
  | 'ch-casey'
  | 'ch-applications'
  | 'ch-landscape'
  | 'ch-firstbuild'
  | 'ch-valley'
  | 'ch-leadership'
  | 'ch-status'

export type CaseStudySectionType =
  | 'overview'
  | 'challenge'
  | 'research'
  | 'insights'
  | 'process'
  | 'iterations'
  | 'finalDesign'
  | 'reflection'
  | 'behindTheDesign'
  | 'role'
  | 'technical'
  | 'outcome'
  | 'approach'
  | 'findings'
  | 'audit'
  | 'designs'
  | 'system'
  | 'casey'
  | 'applications'
  | 'leadership'
  | 'flow'
  | 'decisions'
  | 'prototype'
  | 'constraints'
  | 'firstbuild'
  | 'valley'
  | 'status'

export interface CaseStudySection {
  type: CaseStudySectionType
  heading: string
  /** Short label for the "On this page" nav (defaults to heading). */
  navLabel?: string
  blocks: ContentBlock[]
  /** Whole section is still a draft: shown locally, omitted from production. */
  draft?: boolean
}

export interface CaseStudyMeta {
  role?: string
  timeline?: string
  team?: string
  tools?: string[]
  /** Extra label/value rows, e.g. Methods or Deliverable. */
  extra?: { label: string; value: string }[]
}

export interface Project {
  id: string
  slug: string
  title: string
  tagline: string
  tags: string[]
  /** Used on the homepage project card (and as a fallback for the case study banner if heroImage isn't set). */
  coverImage: ProjectImage
  /** Optional wide (21:9) image for the case study banner — independent of coverImage, since they're rarely the same crop. */
  heroImage?: ProjectImage
  /** A coded hero visual instead of an image. */
  heroVisual?: 'casehacks-cover'
  /** Banner aspect ratio from sm up (default 21 / 9). */
  heroAspect?: string
  /** Banner background, used behind `fit: 'contain'` artwork. */
  heroBackground?: string
  /** Logo shown above the case study title, e.g. the company the work was for. */
  clientLogo?: { src: string; alt: string; height?: number }
  year: string
  isConfidential: boolean
  isFeatured?: boolean
  /** Set to false to hide from the homepage grid, featured-project pick, and
   *  next-project cycling — without deleting anything. The case study route
   *  still works if visited directly. Omit (or true) to keep it public. */
  isPublished?: boolean
  /** Optional recognition, e.g. a hackathon/sprint award — shown on the card and in the case study sidebar. */
  award?: string
  links: ProjectLink[]
  meta?: CaseStudyMeta
  /** Empty when isConfidential is true — ConfidentialNotice renders instead. */
  sections: CaseStudySection[]
  confidentialNote?: string
}
