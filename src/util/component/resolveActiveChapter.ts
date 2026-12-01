/**
 * Picks the chapter to display: the one requested in the route, or the
 * first chapter on disk when none/an unknown one was requested.
 */
export function resolveActiveChapter(chapters: string[], requestedChapter?: string): string | undefined {
  if (requestedChapter && chapters.includes(requestedChapter)) {
    return requestedChapter
  }
  return chapters[0]
}
