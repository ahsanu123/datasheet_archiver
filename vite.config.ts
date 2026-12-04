import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { listChaptersFs, readMarkdownFs } from './scripts/rawMarkdownFs.ts'
import { getComponent } from './src/db/index.ts'
import { isValidRawMarkdownRequest } from './src/util/component/index.ts'

const rootDir = fileURLToPath(new URL('.', import.meta.url))
const assetsDir = path.join(rootDir, 'src/assets')

// Both GitHub Pages (production) and local dev now serve this app from the
// same `/datasheet_archiver` subpath, so routes/links behave identically in
// both environments — see `base` below and `src/App.tsx`, which derives its
// wouter `base` from Vite's `BASE_URL` rather than hardcoding this.
const BASE_PATH = '/datasheet_archiver'

/** Matches the dedicated raw-route paths: `/component/:id/raw` and `/component/:id/:chapter/raw`, under `BASE_PATH`. */
const RAW_ROUTE_PATTERN = new RegExp(`^${BASE_PATH}/component/([^/]+)(?:/([^/]+))?/raw/?$`)

function sendNotFound(res: import('node:http').ServerResponse) {
  res.statusCode = 404
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.end('404 Not Found')
}

function sendRawMarkdown(res: import('node:http').ServerResponse, componentId: string, chapter: string | undefined) {
  const chapters = listChaptersFs(assetsDir, componentId)
  const content = isValidRawMarkdownRequest(chapters, chapter)
    ? readMarkdownFs(assetsDir, componentId, chapters.length > 0 ? chapter : undefined)
    : undefined

  if (content === undefined) {
    sendNotFound(res)
    return
  }
  res.statusCode = 200
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.end(content)
}

/**
 * Dev-only middleware so `/component/:id/raw` and `/component/:id/:chapter/raw`
 * return a true `text/plain` body with no HTML/SPA wrapper — registered via
 * `configureServer` so it runs before Vite's own SPA-fallback middleware,
 * which would otherwise serve `index.html` for these paths. Production
 * (GitHub Pages, no server to run middleware on) instead gets the same
 * behavior from pre-generated static files; see
 * `scripts/generate-raw-markdown-files.mjs`.
 */
function rawMarkdownDevMiddleware(): Plugin {
  return {
    name: 'raw-markdown-dev-middleware',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url ?? '').split('?')[0]

        const rawMatch = pathname.match(RAW_ROUTE_PATTERN)
        if (rawMatch) {
          const [, id, chapter] = rawMatch
          const component = getComponent(decodeURIComponent(id))
          if (!component) return sendNotFound(res)
          return sendRawMarkdown(res, component.id, chapter)
        }

        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), rawMarkdownDevMiddleware()],
  // Always served under `/datasheet_archiver` — in dev so it matches
  // production (GitHub Pages serves this app from that subpath), and so
  // `bun run dev` behaves identically to the deployed site instead of only
  // breaking once deployed.
  base: `${BASE_PATH}/`,
})
