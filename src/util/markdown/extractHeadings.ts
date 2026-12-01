import GithubSlugger from 'github-slugger'

export interface MarkdownHeading {
  depth: number
  text: string
  slug: string
}

/**
 * Pulls `#`/`##`/`###` headings out of markdown source and slugs them the
 * same way `rehype-slug` does, so TOC links match the ids rendered in the
 * page.
 */
export function extractHeadings(content: string): MarkdownHeading[] {
  const slugger = new GithubSlugger()
  const headings: MarkdownHeading[] = []
  for (const line of content.split('\n')) {
    const match = /^(#{1,3})\s+(.*)$/.exec(line.trim())
    if (!match) continue
    const text = match[2].trim()
    headings.push({ depth: match[1].length, text, slug: slugger.slug(text) })
  }
  return headings
}
