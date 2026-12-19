import { cn } from '../../lib/cn'
import type { CaseStudySection as CaseStudySectionType } from '../../data/projects.types'
import { RevealOnScroll } from '../motion/RevealOnScroll'
import { ContentBlockRenderer } from './ContentBlockRenderer'

interface CaseStudySectionProps {
  section: CaseStudySectionType
  index: number
}

// Reflection is the story's closing beat — a filled blush card with
// contrasting white text, distinct from every other section's plain
// heading-and-paragraph rhythm, matching the reference.
const HIGHLIGHTED_TYPES = new Set(['reflection'])

export function CaseStudySection({ section }: CaseStudySectionProps) {
  // A draft section has no finished content yet, so it never gets the
  // filled "closing beat" treatment.
  const isHighlighted = HIGHLIGHTED_TYPES.has(section.type) && !section.draft

  return (
    <section id={section.type} className="scroll-mt-[calc(var(--nav-height)+16px)] py-7 sm:py-9">
      <RevealOnScroll
        className={cn(
          'flex flex-col gap-4',
          isHighlighted &&
            'rounded-2xl bg-rose-ink p-6 text-white sm:p-10 [&_h3]:text-white [&_li]:text-white [&_p]:text-white',
        )}
      >
        <h2
          className={cn(
            'font-serif-soft text-[1.625rem] font-[560] leading-tight tracking-[-0.01em] sm:text-[2.125rem]',
            isHighlighted ? 'text-white' : 'text-rose-ink',
          )}
        >
          {section.heading}
        </h2>
        <div className="flex flex-col gap-4">
          {section.blocks.map((block, blockIndex) => (
            <ContentBlockRenderer key={blockIndex} block={block} />
          ))}
        </div>
      </RevealOnScroll>
    </section>
  )
}
