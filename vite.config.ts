import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { listChaptersFs, readMarkdownFs } from './scripts/rawMarkdownFs.ts'
import { getComponent } from './src/db/index.ts'
import { isValidRawMarkdownRequest } from './src/util/component/index.ts'

const rootDir = fileURLToPath(new URL('.', import.meta.url))
const mdDir = path.join(rootDir, 'src/md')

/** Matches the dedicated raw-route paths: `/component/:id/raw` and `/component/:id/:chapter/raw`. */
const RAW_ROUTE_PATTERN = /^\/component\/([^/]+)(?:\/([^/]+))?\/raw\/?$/
/** Matches the normal component paths, for the `?raw=true` query-param alias. */
const COMPONENT_ROUTE_PATTERN = /^\/component\/([^/]+)(?:\/([^/]+))?\/?$/

function sendNotFound(res: import('node:http').ServerResponse) {
  res.statusCode = 404
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.end('404 Not Found')
}

function sendRawMarkdown(res: import('node:http').ServerResponse, componentId: string, chapter: string | undefined) {
  const chapters = listChaptersFs(mdDir, componentId)
  const content = isValidRawMarkdownRequest(chapters, chapter)
    ? readMarkdownFs(mdDir, componentId, chapters.length > 0 ? chapter : undefined)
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
 * Dev-only middleware so `/component/:id/raw`, `/component/:id/:chapter/raw`,
 * and `?raw=true` on the normal component paths return a true `text/plain`
 * body with no HTML/SPA wrapper — registered via `configureServer` so it
 * runs before Vite's own SPA-fallback middleware, which would otherwise
 * serve `index.html` for all of these paths. Production (GitHub Pages, no
 * server to run middleware on) instead gets the same behavior from
 * pre-generated static files; see `scripts/generate-raw-markdown-files.mjs`.
 */
function rawMarkdownDevMiddleware(): Plugin {
  return {
    name: 'raw-markdown-dev-middleware',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const [pathname, queryString] = (req.url ?? '').split('?')

        const rawMatch = pathname.match(RAW_ROUTE_PATTERN)
        if (rawMatch) {
          const [, id, chapter] = rawMatch
          const component = getComponent(decodeURIComponent(id))
          if (!component) return sendNotFound(res)
          return sendRawMarkdown(res, component.id, chapter)
        }

        if (new URLSearchParams(queryString ?? '').get('raw') === 'true') {
          const componentMatch = pathname.match(COMPONENT_ROUTE_PATTERN)
          if (componentMatch) {
            const [, id, chapter] = componentMatch
            const component = getComponent(decodeURIComponent(id))
            if (!component) return sendNotFound(res)
            return sendRawMarkdown(res, component.id, chapter)
          }
        }

        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), rawMarkdownDevMiddleware()],
  // GitHub Pages serves this app from a `/datasheet_archiver/` subpath, so the
  // production build needs that prefix baked into asset URLs. Local dev
  // (`vite`/`vite serve`) runs at the server root, so keep it unprefixed there
  // — otherwise `bun run dev` would require visiting `/datasheet_archiver/`
  // instead of `/`.
  base: command === 'build' ? '/datasheet_archiver/' : '/',
}))
