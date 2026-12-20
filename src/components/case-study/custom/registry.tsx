import type { ReactNode } from 'react'
import type { CustomBlockId } from '../../../data/projects.types'
import * as BB from './BlackBerryBlocks'
import * as CH from './CaseHacksBlocks'
import * as CTC from './CloseTheCurtainsBlocks'

const BLOCKS: Record<CustomBlockId, () => ReactNode> = {
  'bb-two-layers': BB.TwoLayers,
  'bb-methods': BB.Methods,
  'bb-themes': BB.Themes,
  'bb-finding-text-hero': BB.FindingTextHero,
  'bb-finding-cards': BB.FindingCards,
  'bb-finding-red-x': BB.FindingRedX,
  'bb-constraints': BB.Constraints,
  'bb-audit-flow': BB.AuditFlow,
  'bb-flexible-hero': BB.FlexibleHero,
  'bb-recommendations': BB.Recommendations,
  'bb-deliverables': BB.Deliverables,
  'ctc-flow': CTC.Flow,
  'ctc-decisions': CTC.Decisions,
  'ctc-scope': CTC.Scope,
  'ch-role': CH.Role,
  'ch-architecture': CH.Architecture,
  'ch-logo': CH.LogoSystem,
  'ch-colour': CH.ColourSystem,
  'ch-type': CH.TypeAndElements,
  'ch-casey': CH.CaseyAndSprites,
  'ch-applications': CH.Applications,
  'ch-landscape': CH.Landscape,
  'ch-firstbuild': CH.FirstBuild,
  'ch-valley': CH.Valley,
  'ch-leadership': CH.Leadership,
  'ch-status': CH.Status,
}

/** Renders a case-study-specific visual block by id. */
export function CustomBlock({ id }: { id: CustomBlockId }) {
  const Block = BLOCKS[id]
  return <Block />
}
