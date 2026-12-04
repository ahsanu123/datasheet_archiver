import 'katex/dist/katex.min.css'
import ReactMarkdown from 'react-markdown'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import { Link } from 'wouter'
import { getImageUrl } from '../assets/index.ts'
import { rehypeRawHtmlMath } from '../util/markdown-parser/index.ts'

interface MarkdownViewProps {
  content: string
  /** Component id, used to resolve image paths that are relative to `src/assets/{componentId}/`. */
  componentId: string
}

/** Whether a markdown image `src` is already an absolute/remote reference that shouldn't be resolved against assets. */
function isAbsoluteSrc(src: string): boolean {
  return /^([a-z][a-z0-9+.-]*:|\/)/i.test(src)
}

/**
 * Renders datasheet markdown: GFM tables/raw HTML tables (`remark-gfm` +
 * `rehype-raw`, since datasheets converted from PDF often embed literal
 * `<table>` HTML rather than pipe-table syntax), LaTeX equations
 * (`remark-math` + `rehype-katex` for regular markdown text, plus our own
 * `rehypeRawHtmlMath` for `$...$` found inside that raw HTML, which
 * `remark-math` never sees), heading ids for the TOC, routing internal links
 * through wouter, and resolving images referenced with a path relative to
 * the component's own `src/assets/{componentId}/` folder (see
 * `src/assets/index.ts`) to their bundled URL.
 */
export function MarkdownView({ content, componentId }: MarkdownViewProps) {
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
        img: ({ src, ...props }) => {
          const resolvedSrc = typeof src === 'string' && !isAbsoluteSrc(src) ? getImageUrl(componentId, src) : src
          return <img src={resolvedSrc ?? src} {...props} />
        },
      }}
    >
      {content}
    </ReactMarkdown>
  )
}
