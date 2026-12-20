import { skillGroups, skillsIntro, type SkillItem, type ToolMarkKey } from '../../data/siteContent'
import figmaIcon from '../../assets/images/icons8-figma-48.png'
import illustratorIcon from '../../assets/images/icons8-adobe-illustrator-24.png'
import photoshopIcon from '../../assets/images/icons8-adobe-photoshop-48.png'
import premiereIcon from '../../assets/images/icons8-adobe-premiere-pro-48.png'
import canvaIcon from '../../assets/images/icons8-canva-48.png'
import { Bounded } from './Bounded'

// Existing logo assets only; tools without one are set as plain text
// rather than with redrawn brand marks.
const MARKS: Record<ToolMarkKey, string> = {
  figma: figmaIcon,
  illustrator: illustratorIcon,
  photoshop: photoshopIcon,
  premiere: premiereIcon,
  canva: canvaIcon,
}

/**
 * Skills & tools: three editorial columns. Design abilities first, then
 * the design tools (with their logos), then code and prototyping with a
 * small AI-assisted development subgroup. One weight throughout; serif
 * column headings over a hairline. On phones the columns stack and each
 * list flows into two columns where there's room.
 */
export function Capabilities() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-8 py-6 sm:scroll-mt-3 sm:py-8">
      <Bounded>
        <div className="flex flex-col gap-2 border-t border-blush-200 pt-7 sm:pt-10 lg:flex-row lg:items-baseline lg:justify-between lg:gap-12">
          <h2 id="skills-title" className="font-serif-soft text-[1.875rem] font-[560] leading-tight tracking-[-0.015em] text-rose-ink sm:text-[2.75rem]">
            Skills &amp; tools
          </h2>
          <p className="max-w-md text-[15px] leading-[1.55] text-graphite-soft sm:text-base">{skillsIntro}</p>
        </div>

        <div className="mt-6 grid gap-6 sm:mt-8 md:grid-cols-3 md:gap-x-8 lg:gap-x-12">
          {skillGroups.map((group) => (
            <section key={group.title} aria-label={group.title} className="border-t border-blush-200 pt-3.5">
              <h3 className="font-serif-soft text-[1.25rem] font-[560] leading-tight text-graphite">{group.title}</h3>
              <SkillList items={group.items} />
              {group.sub && (
                <div className="mt-5">
                  <h4 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-graphite-soft">{group.sub.title}</h4>
                  <SkillList items={group.sub.items} className="mt-2" />
                </div>
              )}
            </section>
          ))}
        </div>
      </Bounded>
    </section>
  )
}

function SkillList({ items, className = 'mt-3' }: { items: SkillItem[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] gap-x-6 gap-y-2 md:grid-cols-1 ${className}`}>
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2.5 text-[15px] leading-[1.4] text-graphite sm:text-[15.5px]">
          {item.mark && (
            <img src={MARKS[item.mark]} alt="" width={18} height={18} loading="lazy" className="h-[18px] w-[18px] shrink-0 object-contain" />
          )}
          {item.label}
        </li>
      ))}
    </ul>
  )
}
