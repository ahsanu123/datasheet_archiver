// Node-only filesystem helpers mirroring `src/md/index.ts`'s layout
// conventions, for tooling (Vite dev middleware, build-time static
// generation) that runs in Node/Bun rather than in the browser bundle.
// `src/md/index.ts` itself relies on Vite's `import.meta.glob`, which only
// works inside modules Vite actually transforms — not in `vite.config.ts` or
// standalone Node scripts — hence this separate, plain-`fs`-based twin.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/** Ordered list of chapter ids available on disk for a given component. */
export function listChaptersFs(mdDir: string, componentId: string): string[] {
  const dir = join(mdDir, componentId)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.slice(0, -'.md'.length))
    .sort()
}

/** Reads a component's markdown source off disk; `chapter` omitted loads the single-page file. */
export function readMarkdownFs(mdDir: string, componentId: string, chapter: string | undefined): string | undefined {
  const path = chapter ? join(mdDir, componentId, `${chapter}.md`) : join(mdDir, `${componentId}.md`)
  return existsSync(path) ? readFileSync(path, 'utf8') : undefined
}
