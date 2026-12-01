import { useParams } from 'wouter'
import { getComponent } from '../db/index.ts'
import { RawMarkdownOutput } from './RawMarkdownOutput.tsx'

/**
 * Serves a component's markdown as raw, unprocessed text for
 * `/component/:id/raw` (single-page datasheets) and
 * `/component/:id/:chapter/raw` (chaptered ones).
 *
 * Unlike `ComponentPage`, an unknown component or chapter here renders a bare
 * "404" instead of the app's friendly "not found" message — this route is
 * for raw content fetches, not human browsing. Note this is still a
 * client-rendered SPA page: the real HTTP response status can't be changed
 * from here (the static host already returned 200/index.html before React
 * mounted), so this only controls what gets rendered for an unmatched id or
 * chapter, not the actual transport-level status code. In dev, a Vite
 * middleware (see `vite.config.ts`) and, for production, pre-generated
 * static files (see `scripts/generate-raw-markdown-files.mjs`) intercept
 * these URLs before the SPA shell loads at all, returning true
 * `text/plain` bodies with no HTML wrapper — this component is only reached
 * when something navigates here client-side instead of via a real request.
 */
export function ComponentRawView() {
  const { id, chapter } = useParams<{ id: string; chapter?: string }>()
  const component = getComponent(id)

  if (!component) {
    return <pre>404</pre>
  }

  return <RawMarkdownOutput componentId={component.id} chapter={chapter} />
}
