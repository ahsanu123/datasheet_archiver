// Build-time static-file generator: GitHub Pages serves plain files with no
// server-side logic, so `vite.config.ts`'s dev middleware (which intercepts
// raw-route requests before the SPA shell loads) has no production
// equivalent. Instead, this script runs after `vite build` and writes a
// literal plain-text file at every valid raw-route path directly into
// `dist/`, so the static host serves those paths as real 200 text/plain-ish
// responses without ever touching `index.html` or React. Invalid
// combinations (unknown component/chapter) intentionally get no file, so
// the host's normal 404 fallback applies there instead.
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { listChaptersFs, readMarkdownFs } from './rawMarkdownFs.ts'
import { allComponents } from '../src/db/index.ts'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const assetsDir = path.join(rootDir, 'src/assets')
const distDir = path.join(rootDir, 'dist')

function writeRawFile(routeDir, content) {
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(path.join(routeDir, 'raw'), content, 'utf8')
}

let fileCount = 0
for (const component of allComponents) {
  const chapters = listChaptersFs(assetsDir, component.id)

  if (chapters.length > 0) {
    for (const chapter of chapters) {
      const content = readMarkdownFs(assetsDir, component.id, chapter)
      if (content === undefined) continue
      writeRawFile(path.join(distDir, 'component', component.id, chapter), content)
      fileCount += 1
    }
    continue
  }

  const content = readMarkdownFs(assetsDir, component.id, undefined)
  if (content === undefined) continue
  writeRawFile(path.join(distDir, 'component', component.id), content)
  fileCount += 1
}

console.log(`Generated ${fileCount} raw markdown file(s) under dist/component/**/raw`)
