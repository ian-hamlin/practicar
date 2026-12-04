import react from '@vitejs/plugin-react'
import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'

/** Date of the latest commit (YYYY-MM-DD), falling back to today outside a git checkout. */
function lastUpdated(): string {
  try {
    return execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim()
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Served from https://ian-hamlin.github.io/practicar/. Routing uses the URL hash
  // (e.g. /practicar/#/verbs/Abrir), so GitHub Pages only ever serves index.html.
  base: '/practicar/',
  plugins: [react()],
  define: {
    __LAST_UPDATED__: JSON.stringify(lastUpdated()),
  },
})
