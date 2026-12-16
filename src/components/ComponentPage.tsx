import { Link, useParams } from 'wouter'
import { getComponent } from '../db/index.ts'
import { getMarkdown, listChapters } from '../assets/index.ts'
import { getComponentBasePath, resolveActiveChapter } from '../util/component/index.ts'
import { MarkdownView } from './MarkdownView.tsx'
import { Toc } from './Toc.tsx'

/** Datasheet viewer: left-hand TOC, right-hand markdown content. Handles both single-page and chaptered components. */
export function ComponentPage() {
  const { id, chapter } = useParams<{ id: string; chapter?: string }>()
  const component = getComponent(id)

  if (!component) {
    return (
      <div>
        <p>Component "{id}" was not found.</p>
        <Link href="/">Back to search</Link>
      </div>
    )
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
        style={{ position: 'sticky', top: '1rem', alignSelf: 'flex-start', maxHeight: '100vh', width: '350px', flexShrink: 0, overflowY: 'auto' }}
      >
        <Link href="/">← Back to search</Link>
        <Toc content={content} basePath={basePath} chapters={getTocChapters()} />
      </aside>
      <main className="datasheet-content">
        <MarkdownView content={content} componentId={component.id} />
      </main>
    </div>
  )
}
