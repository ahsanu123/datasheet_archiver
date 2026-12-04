/**
 * Loads datasheet markdown and image content for a component.
 *
 * Layout on disk (this folder), one folder per component id so markdown and
 * its images live side by side and resolve the same way in local dev and on
 * GitHub Pages:
 *   - `{component_id}/{component_id}.md`        -> single-page datasheet
 *   - `{component_id}/{chapter_name}.md`         -> one chapter of a split datasheet
 *   - `{component_id}/{anything-else}`           -> images referenced by that
 *     component's markdown, e.g. `{component_id}/{component_id}-imgs/foo.jpg`
 *     (see `src/assets/mic5219/`), referenced from markdown with a path
 *     relative to the component's own folder.
 */

// Eagerly bundle every markdown file as raw text. Vite resolves this glob at
// build time, so new .md files just need to be added under this folder.
const markdownModules = import.meta.glob('./*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

// Eagerly resolve every image to its final built URL (hashed filename under
// `BASE_URL` in production, a dev-server path locally), so markdown can
// reference images with disk-relative paths and get working `<img src>`s in
// both environments.
const imageModules = import.meta.glob('./*/**/*.{png,jpg,jpeg,gif,svg,webp,bmp}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Strips the leading `./` glob prefix, e.g. `./mic5219/mic5219.md` -> `mic5219/mic5219.md`. */
function stripGlobPrefix(path: string): string {
  return path.slice('./'.length)
}

const imageUrlsByPath = new Map(
  Object.entries(imageModules).map(([path, url]) => [stripGlobPrefix(path), url]),
)

function singlePageContent(componentId: string): string | undefined {
  return markdownModules[`./${componentId}/${componentId}.md`]
}

function chapterContent(componentId: string, chapter: string): string | undefined {
  return markdownModules[`./${componentId}/${chapter}.md`]
}

/** Ordered list of chapter ids available on disk for a given component (excludes its single-page file, if any). */
export function listChapters(componentId: string): string[] {
  const prefix = `./${componentId}/`
  const singlePageKey = `${prefix}${componentId}.md`
  return Object.keys(markdownModules)
    .filter((path) => path.startsWith(prefix) && path !== singlePageKey)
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

/**
 * Resolves an image path as written in a component's markdown (relative to
 * that component's own folder, e.g. `mic5219-imgs/foo.jpg`) to its built
 * URL. Returns undefined for anything not bundled under this component's
 * folder (e.g. absolute/remote URLs, which callers should pass through
 * unchanged instead).
 */
export function getImageUrl(componentId: string, relativePath: string): string | undefined {
  return imageUrlsByPath.get(`${componentId}/${relativePath}`)
}
