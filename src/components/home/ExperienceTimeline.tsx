import { Link } from 'react-router-dom'
import { experience, type ExperienceEntry } from '../../data/siteContent'
import { cn } from '../../lib/cn'
import { Bounded } from './Bounded'

/**
 * Experience: a quiet timeline that supplements the resume rather than
 * repeating it. Each entry is a two-column grid: role, organization, one
 * sentence and an optional case study link on the left; dates on the right,
 * aligned to the content margin. On phones the dates drop under the
 * organization. Markers sit on the job-title line, and each entry draws the
 * connector down to the next marker, so the rail starts and ends on a dot.
 */
export function ExperienceTimeline() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-8 py-6 sm:scroll-mt-3 sm:py-8">
      <Bounded>
        <div className="border-t border-blush-200 pt-7 sm:pt-10">
          <h2 id="experience-title" className="font-serif-soft text-[1.875rem] font-[560] leading-tight tracking-[-0.015em] text-rose-ink sm:text-[2.75rem]">
            Experience
          </h2>
        </div>

        <ol className="mt-6 sm:mt-8">
          {experience.map((entry, index) => (
            <Entry key={entry.org + entry.role} entry={entry} isLast={index === experience.length - 1} />
          ))}
        </ol>
      </Bounded>
    </section>
  )
}

// Title line box: 17px text at 1.4 leading ≈ 24px, so its centre is ~12px down.
const LINE = 'leading-[24px]'

function Entry({ entry, isLast }: { entry: ExperienceEntry; isLast: boolean }) {
  return (
    <li className={cn('relative pl-7 sm:pl-9', !isLast && 'pb-6 sm:pb-7')}>
      {!isLast && <span aria-hidden="true" className="absolute -bottom-[12px] left-[4px] top-[12px] w-px bg-blush-200" />}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 top-[7.5px] h-[9px] w-[9px] rounded-full ring-[3px] ring-card',
          entry.incoming ? 'bg-rose-ink' : 'bg-blush-300',
        )}
      />

      <div className="grid gap-x-8 sm:grid-cols-[minmax(0,1fr)_auto]">
        <h3 className={cn('text-base font-semibold text-graphite sm:text-[1.0625rem]', LINE)}>
          {entry.role}
          <span className="block text-[15px] font-medium leading-[1.45] text-rose-ink">{entry.org}</span>
        </h3>
        <p className={cn('mt-0.5 text-[13.5px] tabular-nums text-graphite-soft sm:col-start-2 sm:row-start-1 sm:mt-0 sm:text-right sm:text-[14px]', 'sm:leading-[24px]')}>
          {entry.incoming && (
            <>
              <span className="font-semibold text-rose-ink">Incoming</span>
              <span aria-hidden="true"> · </span>
            </>
          )}
          {entry.period}
        </p>

        <div className="sm:col-start-1">
          {entry.summary && <p className="mt-1.5 max-w-[40rem] text-[15px] leading-[1.55] text-graphite">{entry.summary}</p>}
          {entry.caseStudy && (
            <Link
              to={entry.caseStudy}
              className="mt-0.5 inline-flex min-h-10 items-center gap-1 rounded-sm text-[14px] font-medium text-rose-ink underline decoration-rose-ink/35 underline-offset-4 hover:decoration-rose-ink"
            >
              Read the case study<span className="sr-only">: {entry.org}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </li>
  )
}
