import { useMemo } from 'react'
import { Link } from 'wouter'
import { extractHeadings } from '../util/markdown/index.ts'
import { getDeployBasePath } from '../util/url/index.ts'
import { LatexText } from './LatexText.tsx'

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
  const explicitChapters = chapters && chapters.ids.length > 0 ? chapters : undefined
  // No file-based chapters to list (e.g. a large single-page datasheet like
  // NCP133-D.md) — fall back to parsing top-level `#` headers as chapter-like sections.
  const parsedSections = useMemo(
    () => (explicitChapters ? [] : headings.filter((heading) => heading.depth === 1)),
    [explicitChapters, headings],
  )
  // Native `<a href>` anchors (below) aren't routed through wouter's `Link`,
  // so unlike `componentPath` further down, they need the deploy base path
  // prepended manually or they'll resolve against the domain root.
  const deployedBasePath = `${getDeployBasePath()}${basePath}`

  return (
    <nav aria-label="Table of contents">
      {explicitChapters && (
        <ul>
          {explicitChapters.ids.map((chapter) => (
            <li key={chapter} aria-current={chapter === explicitChapters.active ? 'page' : undefined}>
              <Link href={`${explicitChapters.componentPath}/${chapter}`}>{chapter}</Link>
            </li>
          ))}
        </ul>
      )}
      {!explicitChapters && parsedSections.length > 0 && (
        <ul>
          {parsedSections.map((section) => (
            <li key={section.slug}>
              <a href={`${deployedBasePath}#${section.slug}`}>
                <LatexText text={section.text} />
              </a>
            </li>
          ))}
        </ul>
      )}
      <ul>
        {headings
          .filter((heading) => heading.depth > 1)
          .map((heading) => (
            <li key={heading.slug} style={{ paddingLeft: (heading.depth - 2) * 12 }}>
              <a href={`${deployedBasePath}#${heading.slug}`}>
                <LatexText text={heading.text} />
              </a>
            </li>
          ))}
      </ul>
    </nav>
  )
}
