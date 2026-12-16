/**
 * Aggregates every group's component list into a single Orama search index.
 *
 * Each `src/db/{group}/index.ts` module only exports plain data
 * (`groupMeta` + `components`); this module is the only place that knows
 * about Orama itself.
 */
import { create, insert, search, type Orama } from '@orama/orama'
import type { ComponentMeta, GroupMeta } from '../model/index.ts'
import { toComponentDocument } from '../util/orama/index.ts'

import * as avrMcu from './avr-mcu/index.ts'
import * as gateDriver from './gate-driver/index.ts'
import * as ioExpander from './io-expander/index.ts'
import * as motorDriver from './motor-driver/index.ts'
import * as nfcFrontend from './nfc-frontend/index.ts'
import * as railToRailOpamp from './rail-to-rail-opamp/index.ts'
import * as voltageRegulator from './voltage-regulator/index.ts'

/** Every group module registered in the database, in display order. */
const groupModules = [voltageRegulator, railToRailOpamp, motorDriver, ioExpander, gateDriver, nfcFrontend, avrMcu]

export const groups: GroupMeta[] = groupModules.map((mod) => mod.groupMeta)

export const allComponents: ComponentMeta[] = groupModules.flatMap((mod) => mod.components)

/** Orama document shape: flattened component metadata used for search. */
const componentSchema = {
  id: 'string',
  group: 'string',
  series: 'string',
  title: 'string',
  description: 'string',
  category: 'string',
  variables: 'string',
} as const

export type { ComponentDocument } from '../model/index.ts'

let dbPromise: Promise<Orama<typeof componentSchema>> | null = null

/** Lazily builds (and memoizes) the Orama index containing all components. */
export function getComponentDb(): Promise<Orama<typeof componentSchema>> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = create({ schema: componentSchema })
      for (const component of allComponents) {
        await insert(db, toComponentDocument(component))
      }
      return db
    })()
  }
  return dbPromise
}

/** Full-text search over all components, optionally scoped to a group. */
export async function searchComponents(
  query: string,
  options: { group?: string } = {},
): Promise<ComponentMeta[]> {
  const db = await getComponentDb()
  const results = await search(db, {
    term: query,
    ...(options.group ? { where: { group: options.group } } : {}),
  })
  const byId = new Map(allComponents.map((c) => [c.id, c]))
  return results.hits.map((hit) => byId.get(hit.document.id)).filter((c): c is ComponentMeta => !!c)
}

export function getComponent(id: string): ComponentMeta | undefined {
  return allComponents.find((c) => c.id === id)
}

export function getGroup(id: string): GroupMeta | undefined {
  return groups.find((g) => g.id === id)
}
