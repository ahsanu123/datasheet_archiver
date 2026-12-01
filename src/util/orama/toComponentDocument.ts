import type { ComponentDocument, ComponentMeta } from '../../model/index.ts'

export type { ComponentDocument } from '../../model/index.ts'

/** Converts a component's metadata into the flat document Orama indexes/searches. */
export function toComponentDocument(component: ComponentMeta): ComponentDocument {
  return {
    id: component.id,
    group: component.group,
    series: component.series,
    title: component.title,
    description: component.description,
    category: component.category,
    variables: component.variables.map((v) => `${v.name}: ${v.value}`).join(', '),
  }
}
