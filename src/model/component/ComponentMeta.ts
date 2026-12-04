import type { GroupId } from '../group/index.ts'
import type { ComponentVariable } from './ComponentVariable.ts'

/**
 * Metadata describing one component. The actual datasheet content (markdown
 * plus any images it references) lives under `src/assets/{id}/` and is
 * referenced via `id` (see src/assets/index.ts).
 */
export interface ComponentMeta {
  /** Unique id, also used as the asset folder name under src/assets/. */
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
   * (src/assets/{id}/{chapter}.md). Omitted/empty when the datasheet is a
   * single page (src/assets/{id}/{id}.md).
   */
  chapters?: string[]
}
