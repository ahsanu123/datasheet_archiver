import 'katex/dist/katex.min.css'
import ReactMarkdown from 'react-markdown'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { Link } from 'wouter'
import { rehypeRawHtmlMath } from '../util/markdown-parser/index.ts'

interface MarkdownViewProps {
  content: string
}

/**
 * Renders datasheet markdown: GFM tables/raw HTML tables (`remark-gfm` +
 * `rehype-raw`, since datasheets converted from PDF often embed literal
 * `<table>` HTML rather than pipe-table syntax), LaTeX equations
 * (`remark-math` + `rehype-katex` for regular markdown text, plus our own
 * `rehypeRawHtmlMath` for `$...$` found inside that raw HTML, which
 * `remark-math` never sees), heading ids for the TOC, and routing internal
 * links through wouter.
 */
export function MarkdownView({ content }: MarkdownViewProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeRaw, rehypeRawHtmlMath, rehypeKatex, rehypeSlug, rehypeAutolinkHeadings]}
      components={{
        a: ({ href, children, ...props }) => {
          if (href?.startsWith('/')) {
            return (
              <Link href={href} {...props}>
                {children}
              </Link>
            )
          }
          return (
            <a href={href} {...props}>
              {children}
            </a>
          )
        },
      }}
    >
      {content}
    </ReactMarkdown>
  )
}
