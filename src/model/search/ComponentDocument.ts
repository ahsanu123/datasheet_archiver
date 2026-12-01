/** Orama document schema: flattened component metadata used for search indexing/queries. */
export interface ComponentDocument {
  id: string
  group: string
  series: string
  title: string
  description: string
  category: string
  /** Flattened "name: value" pairs so free-text search can match them. */
  variables: string
}
