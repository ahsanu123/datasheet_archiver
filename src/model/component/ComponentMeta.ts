import type { GroupId } from '../group/index.ts'
import type { ComponentVariable } from './ComponentVariable.ts'

/**
 * Metadata describing one component. The actual datasheet content lives as
 * markdown under `src/md/` and is referenced via `id` (see src/md/index.ts).
 */
export interface ComponentMeta {
  /** Unique id, also used as the markdown file/folder name under src/md/. */
  id: string
  /** Group this component belongs to, e.g. "voltage-regulator". */
  group: GroupId
  /** Product series/family, e.g. "LM317". */
  series: string
  /** Full display title, e.g. "LM317 Adjustable Voltage Regulator". */
  title: string
  /** Short human readable summary. */
  description: string
  /** Category label shown in UI, e.g. "Linear Voltage Regulator". */
  category: string
  /** Important electronic variables (voltage, current, package, etc). */
  variables: ComponentVariable[]
  /**
   * Ordered chapter ids when the datasheet is split into multiple pages
   * (src/md/{id}/{chapter}.md). Omitted/empty when the datasheet is a single
   * page (src/md/{id}.md).
   */
  chapters?: string[]
}
