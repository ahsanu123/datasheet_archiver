import { Link, useParams, useSearch } from 'wouter'
import { getComponent } from '../db/index.ts'
import { getMarkdown, listChapters } from '../md/index.ts'
import { getComponentBasePath, resolveActiveChapter } from '../util/component/index.ts'
import { getSearchParam } from '../util/url/index.ts'
import { MarkdownView } from './MarkdownView.tsx'
import { RawMarkdownOutput } from './RawMarkdownOutput.tsx'
import { Toc } from './Toc.tsx'

/** Datasheet viewer: left-hand TOC, right-hand markdown content. Handles both single-page and chaptered components. */
export function ComponentPage() {
  const { id, chapter } = useParams<{ id: string; chapter?: string }>()
  const search = useSearch()
  const component = getComponent(id)

  if (!component) {
    return (
      <div>
        <p>Component "{id}" was not found.</p>
        <Link href="/">Back to search</Link>
      </div>
    )
  }

  // `?raw=true` is an alternative to the dedicated `/raw` routes for callers
  // that want raw text but can't (or don't want to) change the path — e.g.
  // adding a query param to a link they already have. Matches the exact
  // same chapter validation as `/raw` (no "fall back to first chapter"
  // leniency), so it 404s on the same inputs the dedicated route would.
  if (getSearchParam(search, 'raw') === 'true') {
    return <RawMarkdownOutput componentId={component.id} chapter={chapter} />
  }

  const chapters = listChapters(component.id)
  const activeChapter = chapters.length > 0 ? resolveActiveChapter(chapters, chapter) : undefined
  const content = chapters.length > 0 ? getMarkdown(component.id, activeChapter) : getMarkdown(component.id)

  if (!content) {
    return (
      <div>
        <p>
          No markdown content found for "{component.id}"{activeChapter ? ` / "${activeChapter}"` : ''}.
        </p>
        <Link href="/">Back to search</Link>
      </div>
    )
  }

  const basePath = getComponentBasePath(component.id, activeChapter)

  // Explicit (file-based) chapters, when this component's datasheet is split
  // across multiple markdown files; Toc falls back to parsing `#` headers
  // out of `content` itself when this is undefined.
  const getTocChapters = () =>
    chapters.length > 0
      ? { ids: chapters, active: activeChapter, componentPath: `/component/${component.id}` }
      : undefined

  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <aside
        style={{ position: 'sticky', top: '1rem', alignSelf: 'flex-start', maxHeight: '100vh', minWidth: '350px', overflowY: 'auto' }}
      >
        <Link href="/">← Back to search</Link>
        <Toc content={content} basePath={basePath} chapters={getTocChapters()} />
      </aside>
      <main>
        <MarkdownView content={content} />
      </main>
    </div>
  )
}
