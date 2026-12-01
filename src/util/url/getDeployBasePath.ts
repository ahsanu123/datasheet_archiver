/**
 * Vite's `BASE_URL` (see `base` in `vite.config.ts`) is the app's deploy
 * path prefix — e.g. `/datasheet_archiver` when hosted on a domain that
 * serves multiple projects under subpaths. Wouter's `Link`/`Router` apply
 * this prefix automatically, but plain `<a href="...">` tags (used for
 * same-page fragment anchors so the browser's native scroll-to-hash works)
 * don't, so any such anchor must prepend this manually or it'll resolve
 * against the domain root instead of the deployed subpath.
 */
export function getDeployBasePath(): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '')
}
