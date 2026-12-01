import ReactMarkdown from 'react-markdown'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { Link } from 'wouter'

interface MarkdownViewProps {
  content: string
}

/** Renders datasheet markdown, giving headings ids (for the TOC) and routing internal links through wouter. */
export function MarkdownView({ content }: MarkdownViewProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug, rehypeAutolinkHeadings]}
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
