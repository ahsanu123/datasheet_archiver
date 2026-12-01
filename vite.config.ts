import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  // GitHub Pages serves this app from a `/datasheet_archiver/` subpath, so the
  // production build needs that prefix baked into asset URLs. Local dev
  // (`vite`/`vite serve`) runs at the server root, so keep it unprefixed there
  // — otherwise `bun run dev` would require visiting `/datasheet_archiver/`
  // instead of `/`.
  base: command === 'build' ? '/datasheet_archiver/' : '/',
}))
