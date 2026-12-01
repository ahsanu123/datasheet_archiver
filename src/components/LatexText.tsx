import katex from 'katex'
import { Fragment } from 'react'
import { splitMathSegments } from '../util/markdown-parser/index.ts'

interface LatexTextProps {
  /** Plain text that may contain `$...$`/`$$...$$` LaTeX, e.g. a heading label pulled straight from markdown source. */
  text: string
}

/**
 * Renders inline/display LaTeX found in otherwise plain text (not full
 * markdown) via KaTeX — used by `Toc` for heading labels, since those are
 * extracted directly from the markdown source rather than going through
 * `react-markdown`'s own `remark-math`/`rehype-katex` pipeline. Falls back
 * to the literal `$...$` text if KaTeX can't parse an expression.
 */
export function LatexText({ text }: LatexTextProps) {
  const segments = splitMathSegments(text)
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.type === 'text') return <Fragment key={index}>{segment.value}</Fragment>

        try {
          const html = katex.renderToString(segment.value.trim(), {
            throwOnError: false,
            displayMode: segment.displayMode,
          })
          return <span key={index} dangerouslySetInnerHTML={{ __html: html }} />
        } catch {
          const literal = segment.displayMode ? `$$${segment.value}$$` : `$${segment.value}$`
          return <Fragment key={index}>{literal}</Fragment>
        }
      })}
    </>
  )
}
