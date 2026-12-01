/**
 * Whether a raw-markdown request shape is valid for a component with the
 * given on-disk chapters: chaptered components require a `chapter` that
 * actually exists; single-page components (no chapters on disk) require no
 * chapter segment at all. This is the single source of truth for "valid raw
 * request" shared by `ComponentRawView` (client-side render), the Vite dev
 * middleware, and the build-time static-file generator, so all three agree
 * on exactly the same set of valid/404 URLs.
 */
export function isValidRawMarkdownRequest(chapters: string[], chapter: string | undefined): boolean {
  return chapters.length > 0 ? chapter !== undefined && chapters.includes(chapter) : chapter === undefined
}
