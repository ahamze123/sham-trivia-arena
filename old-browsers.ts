import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import postcss, { type Plugin as CssPlugin } from 'postcss'
import cascadeLayers from '@csstools/postcss-cascade-layers'
import { transform } from 'lightningcss'

/** Splits "a b" but keeps calc(a + b) together. */
const words = (value: string) => value.match(/(?:[^\s(]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))+/g) || [value]

/** The same selector, only for the browsers without gaps (the mark sits on the same element as the TV mark) */
const noGap = (s: string) => (s.startsWith('[data-tv]') ? `.no-gap${s}` : `.no-gap ${s}`)

/** Properties these browsers do not know yet, written with the ones they do know. */
const olderWords: CssPlugin = {
  postcssPlugin: 'older-words',
  Once(root) {
    // Starting values for Tailwind's own variables, meant for browsers without @property
    root.walkAtRules('supports', (rule) => {
      if (rule.params.includes('-webkit-hyphens') && rule.params.includes('margin-trim')) rule.replaceWith(rule.nodes || [])
    })
    // The same browsers do not know :focus-visible
    root.walkRules(/:focus-visible/, (rule) => {
      const selectors = rule.selectors.filter((s) => s.includes(':focus-visible')).map((s) => noGap(s.replace(/:focus-visible/g, ':focus')))
      rule.after(rule.clone({ selectors }))
    })
    root.walkDecls((d) => {
      // Screen heights without the "moving browser bars" part
      d.value = d.value.replace(/(\d)dvh/g, '$1vh')
      // Before 2020 only grids had gaps; boxes in a row or a column get margins instead
      if (/^(gap|column-gap|row-gap)$/.test(d.prop)) {
        const rule = d.parent as postcss.Rule
        const [down, across = down] = words(d.value)
        const add = (only: string, prop: string, value: string) =>
          rule.after(
            rule.clone({
              selectors: rule.selectors.map((s) => `${noGap(s)}${only} > * + *`),
              nodes: [postcss.decl({ prop, value, important: d.important })],
            })
          )
        if (d.prop !== 'row-gap') add(':not(.grid):not(.has-pic):not(.flex-col)', 'margin-inline-start', across)
        if (d.prop !== 'column-gap') add('.flex-col:not(.grid):not(.has-pic):not(.home):not(.res)', 'margin-top', down)
      }
      const set = (names: string[]) => {
        const [a, b = a, c = a, e = b] = words(d.value)
        const values = names.length === 2 ? [a, b] : [a, b, c, e]
        names.forEach((prop, i) => d.cloneBefore({ prop, value: values[i] }))
        d.remove()
      }
      if (/^(padding|margin)-(inline|block)$/.test(d.prop)) set([`${d.prop}-start`, `${d.prop}-end`])
      else if (d.prop === 'inset') set(['top', 'right', 'bottom', 'left'])
      else if (d.prop === 'rotate') d.replaceWith(d.clone({ prop: 'transform', value: `rotate(${d.value})` }))
      else if (d.prop === 'inset-inline-end' || d.prop === 'inset-inline-start') {
        const rule = d.parent as postcss.Rule
        const end = d.prop.endsWith('end')
        for (const [dir, side] of [['rtl', end ? 'left' : 'right'], ['ltr', end ? 'right' : 'left']])
          rule.after(rule.clone({ selectors: rule.selectors.map((s) => `[dir=${dir}] ${s}`), nodes: [d.clone({ prop: side })] }))
        d.remove()
      }
    })
  },
}

/**
 * The browsers inside many TVs are a few years old and skip most of a modern stylesheet, which leaves the page
 * without any design. They get their own copy of the styles in older words; every other browser never loads it.
 */
export function oldBrowsersPlugin(): Plugin {
  let outDir = 'dist'
  return {
    name: 'old-browsers',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle: {
      // One after the other: this file has to be there when the list of offline files is written
      sequential: true,
      async handler() {
        const assets = join(outDir, 'assets')
        const main = readdirSync(assets).find((f) => /^index-.*\.css$/.test(f))!
        const css = readFileSync(join(assets, main), 'utf8')
        const plain = await postcss([cascadeLayers({ onRevertLayerKeyword: false }), olderWords]).process(css, { from: undefined })
        const chrome = 76 << 16
        const { code } = transform({ filename: 'old.css', code: Buffer.from(plain.css), minify: true, targets: { chrome } })
        const name = main.replace('index-', 'old-')
        writeFileSync(join(assets, name), code)
        const page = join(outDir, 'index.html')
        const html = readFileSync(page, 'utf8')
        const link = html.match(/href="([^"]*)index-[^"]*\.css"/)![1]
        writeFileSync(
          page,
          html.replace(
          '</head>',
          `  <script>if(!window.CSSLayerBlockRule){document.write('<link rel="stylesheet" href="${link}${name}">');if(!CSS.supports('inset','0'))document.documentElement.className='no-gap'}</script>\n  </head>`
        )
        )
      },
    },
  }
}
