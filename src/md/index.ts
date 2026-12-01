/**
 * Loads datasheet markdown content for a component.
 *
 * Layout on disk (this folder):
 *   - `{component_id}.md`              -> single-page datasheet
 *   - `{component_id}/{chapter_name}.md` -> one datasheet split into chapters
 */

// Eagerly bundle every markdown file as raw text. Vite resolves this glob at
// build time, so new .md files just need to be added under this folder.
const singlePageModules = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>
const chapterModules = import.meta.glob('./*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

function singlePageContent(componentId: string): string | undefined {
  return singlePageModules[`./${componentId}.md`]
}

function chapterContent(componentId: string, chapter: string): string | undefined {
  return chapterModules[`./${componentId}/${chapter}.md`]
}

/** Ordered list of chapter ids available on disk for a given component. */
export function listChapters(componentId: string): string[] {
  const prefix = `./${componentId}/`
  return Object.keys(chapterModules)
    .filter((path) => path.startsWith(prefix))
    .map((path) => path.slice(prefix.length, -'.md'.length))
    .sort()
}

/**
 * Returns the markdown source for a component.
 * - When `chapter` is omitted, loads the single-page file.
 * - When `chapter` is provided, loads that chapter's file.
 */
export function getMarkdown(componentId: string, chapter?: string): string | undefined {
  return chapter ? chapterContent(componentId, chapter) : singlePageContent(componentId)
}
