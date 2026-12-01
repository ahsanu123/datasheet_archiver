import { Link, useParams } from 'wouter'
import { getComponent } from '../db/index.ts'
import { getMarkdown, listChapters } from '../md/index.ts'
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

  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      <aside>
        <Link href="/">← Back to search</Link>
        <Toc
          content={content}
          basePath={basePath}
          chapters={
            chapters.length > 0
              ? { ids: chapters, active: activeChapter, componentPath: `/component/${component.id}` }
              : undefined
          }
        />
      </aside>
      <main>
        <MarkdownView content={content} />
      </main>
    </div>
  )
}
