import { useMemo } from 'react'
import { Link } from 'wouter'
import { extractHeadings } from '../util/markdown/index.ts'

interface TocProps {
  /** Raw markdown source of the page/chapter currently being viewed. */
  content: string
  /** Base path (without hash) the heading links should point at, e.g. `/component/lm317`. */
  basePath: string
  /** When the datasheet is split into chapters, the ordered chapter ids and the active one. */
  chapters?: { ids: string[]; active?: string; componentPath: string }
}

export function Toc({ content, basePath, chapters }: TocProps) {
  const headings = useMemo(() => extractHeadings(content), [content])

  return (
    <nav aria-label="Table of contents">
      {chapters && chapters.ids.length > 0 && (
        <ul>
          {chapters.ids.map((chapter) => (
            <li key={chapter} aria-current={chapter === chapters.active ? 'page' : undefined}>
              <Link href={`${chapters.componentPath}/${chapter}`}>{chapter}</Link>
            </li>
          ))}
        </ul>
      )}
      <ul>
        {headings.map((heading) => (
          <li key={heading.slug} style={{ paddingLeft: (heading.depth - 2) * 12 }}>
            <Link href={`${basePath}#${heading.slug}`}>{heading.text}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
