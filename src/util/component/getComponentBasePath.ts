/**
 * Builds the route path for a component page: single-page components link
 * to `/component/{id}`, chaptered ones link to `/component/{id}/{chapter}`.
 */
export function getComponentBasePath(componentId: string, activeChapter?: string): string {
  return activeChapter ? `/component/${componentId}/${activeChapter}` : `/component/${componentId}`
}
