import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { USED_CATEGORY_PICTURES } from './src/data/realPhotos'
import { oldBrowsersPlugin } from './old-browsers'

/** Writes dist/sw.js with the list of files to keep for offline play. */
function offlinePlugin(): Plugin {
  let outDir = 'dist'
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const path = join(dir, name)
      return statSync(path).isDirectory() ? walk(path) : [path]
    })
  return {
    name: 'offline-files',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle: {
      sequential: true,
      handler() {
        const files = walk(outDir)
          .map((path) => relative(outDir, path).split('\\').join('/'))
          .filter((f) => f !== 'sw.js' && f !== 'share.jpg')
          .sort()
        const isMedia = (f: string) => /^(images|sounds|e3d)\//.test(f)
        const hash = (list: string[]) => {
          const h = createHash('sha256')
          list.forEach((f) => h.update(f).update(readFileSync(join(outDir, f))))
          return h.digest('hex').slice(0, 10)
        }
        const core = files.filter((f) => !isMedia(f))
        // Of the older category photos in images/cats only a few are still shown
        const shown = new Set(USED_CATEGORY_PICTURES.map((p) => `images/${p}`))
        const media = files.filter((f) => isMedia(f) && (!f.startsWith('images/cats/') || shown.has(f)))
        const code = readFileSync('service-worker.js', 'utf8')
          .replace('__CORE__', () => JSON.stringify(core))
          .replace('__MEDIA__', () => JSON.stringify(media))
          .replace('__CORE_HASH__', hash(core))
          .replace('__MEDIA_HASH__', hash(media))
        writeFileSync(join(outDir, 'sw.js'), code)
      },
    },
  }
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/sham-trivia-arena/' : './',
  plugins: [react(), tailwindcss(), oldBrowsersPlugin(), offlinePlugin()],
  // The code also runs in the browsers of TVs from the last few years
  build: { target: ['chrome76', 'safari14'] },
  server: {
    port: 5173,
    host: true,
  },
}))
