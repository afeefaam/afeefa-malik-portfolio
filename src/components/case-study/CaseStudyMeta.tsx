import type { CaseStudyMeta as CaseStudyMetaType, ProjectLink } from '../../data/projects.types'
import { LinkButtonRow } from './LinkButtonRow'

interface CaseStudyMetaProps {
  meta?: CaseStudyMetaType
  links: ProjectLink[]
  award?: string
}

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-graphite-soft">{label}</span>
      <span className="text-[14.5px] font-medium leading-snug text-graphite">{value}</span>
    </div>
  )
}

/**
 * The compact project-info card — a filled blush block (matching the
 * reference's coral sidebar card) holding Role / Timeline / Team / Tools
 * and any project link (e.g. a "View Figma" button).
 */
export function CaseStudyMeta({ meta, links, award }: CaseStudyMetaProps) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border border-blush-200 bg-blush-50 p-4 sm:p-5 lg:grid-cols-1">
      {award && <MetaField label="Award" value={award} />}
      {meta?.role && <MetaField label="Role" value={meta.role} />}
      {meta?.timeline && <MetaField label="Timeline" value={meta.timeline} />}
      {meta?.team && <MetaField label="Team" value={meta.team} />}
      {meta?.extra?.map((row) => <MetaField key={row.label} label={row.label} value={row.value} />)}
      {meta?.tools && meta.tools.length > 0 && (
        <MetaField label="Tools" value={meta.tools.join(', ')} />
      )}
      {links.length > 0 && (
        <div className="col-span-2 mt-1 border-t border-blush-200 pt-4 lg:col-span-1">
          <LinkButtonRow links={links} tone="stacked" />
        </div>
      )}
    </div>
  )
}
