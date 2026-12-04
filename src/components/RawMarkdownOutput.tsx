import { getMarkdown, listChapters } from '../assets/index.ts'
import { isValidRawMarkdownRequest } from '../util/component/index.ts'

interface RawMarkdownOutputProps {
  componentId: string
  /** Chapter requested in the route/query, if any; validated exactly against what's on disk. */
  chapter?: string
}

/**
 * Renders a component's markdown as raw, unprocessed text — no TOC, no
 * react-markdown rendering, just the file content — or a bare "404" when the
 * chapter shape doesn't match what's actually on disk. Shared by
 * `ComponentRawView` (the dedicated `/raw` routes) and `ComponentPage`'s
 * `?raw=true` query-param handling, so both produce identical output.
 */
export function RawMarkdownOutput({ componentId, chapter }: RawMarkdownOutputProps) {
  const chapters = listChapters(componentId)
  const content = isValidRawMarkdownRequest(chapters, chapter)
    ? getMarkdown(componentId, chapters.length > 0 ? chapter : undefined)
    : undefined

  if (content === undefined) {
    return <pre>404</pre>
  }

  return <pre style={{ whiteSpace: 'pre-wrap' }}>{content}</pre>
}
