import { useParams } from 'wouter'
import { getComponent } from '../db/index.ts'
import { getMarkdown, listChapters } from '../md/index.ts'

/**
 * Resolves raw markdown content for a component, matching `chapter` exactly
 * (no "fall back to the first chapter" leniency like `ComponentPage` uses):
 * - Chaptered components (split across files) require a known `chapter`.
 * - Single-page components (no chapters on disk) require no `chapter` at all.
 * Any mismatch (unknown chapter, chapter given for a single-page component,
 * or no chapter given for a chaptered one) resolves to `undefined` -> 404.
 */
function resolveRawContent(componentId: string, chapters: string[], chapter: string | undefined): string | undefined {
  if (chapters.length > 0) {
    return chapter && chapters.includes(chapter) ? getMarkdown(componentId, chapter) : undefined
  }
  return chapter ? undefined : getMarkdown(componentId)
}

/**
 * Serves a component's markdown as raw, unprocessed text — no TOC, no
 * react-markdown rendering, just the file content (useful for
 * scripts/tools that want the source rather than the rendered page). Used
 * for both `/component/:id/raw` (single-page datasheets) and
 * `/component/:id/:chapter/raw` (chaptered ones).
 *
 * Unlike `ComponentPage`, an unknown component or chapter here renders a bare
 * "404" instead of the app's friendly "not found" message — this route is
 * for raw content fetches, not human browsing. Note this is still a
 * client-rendered SPA page: the real HTTP response status can't be changed
 * from here (the static host already returned 200/index.html before React
 * mounted), so this only controls what gets rendered for an unmatched id or
 * chapter, not the actual transport-level status code.
 */
export function ComponentRawView() {
  const { id, chapter } = useParams<{ id: string; chapter?: string }>()
  const component = getComponent(id)
  const chapters = component ? listChapters(component.id) : []
  const content = component ? resolveRawContent(component.id, chapters, chapter) : undefined

  if (content === undefined) {
    return <pre>404</pre>
  }

  return <pre style={{ whiteSpace: 'pre-wrap' }}>{content}</pre>
}
