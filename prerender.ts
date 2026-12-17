import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import path from 'path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer, type Plugin } from 'vite'
import { toMarkdown } from './markdown'

const OUT = path.resolve(__dirname, 'dist')

const setMeta = (html: string, selector: string, value: string) =>
  html.replace(new RegExp(`(<meta ${selector} content=")[^"]*(")`), `$1${value}$2`)

/** Renders every route into static HTML (plus a markdown sibling); production pages ship no JavaScript bundle. */
export function prerender(): Plugin {
  return {
    name: 'prerender',
    apply: 'build',
    async closeBundle() {
      const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
      try {
        const [{ default: App }, { routes, notFound, SITE_URL }] = await Promise.all([
          server.ssrLoadModule('/app.tsx'),
          server.ssrLoadModule('/routes/index.ts'),
        ])
        // Pages are fully static: no JavaScript bundle (the email copy script is inline) and the
        // small stylesheet is inlined, so nothing blocks the first paint.
        let template = readFileSync(path.join(OUT, 'index.html'), 'utf8').replace(
          /\s*<script type="module"[^>]*src="\/assets\/[^"]+\.js"><\/script>/,
          '',
        )
        template = template.replace(
          /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)">/,
          (_, file) => `<style>${readFileSync(path.join(OUT, file), 'utf8')}</style>`,
        )
        rmSync(path.join(OUT, 'assets'), { recursive: true })

        const write = (file: string, content: string) => {
          mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true })
          writeFileSync(path.join(OUT, file), content)
        }

        const render = (
          route: string,
          name: string,
          { title, description, font }: { title: string; description: string; font?: string },
        ) => {
          const url = SITE_URL + route
          const body = renderToString(createElement(App, { path: route }))
          let html = template
            .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
            .replace(/<title>.*<\/title>/, `<title>${title}</title>`)
            .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
            .replace(
              /(<link rel="alternate" type="text\/markdown" href=")[^"]*(")/,
              `$1${SITE_URL}/${name}.md$2`,
            )
          if (font) {
            html = html
              .replace(/\s*<link\s+rel="preload"[^>]*>/g, '')
              .replace(
                '</title>',
                `</title>\n    <link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin />`,
              )
          }
          html = setMeta(html, 'name="description"', description)
          html = setMeta(html, 'property="og:url"', url)
          html = setMeta(html, 'property="og:title"', title)
          html = setMeta(html, 'property="og:description"', description)
          const main = body.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? body
          return { html, md: toMarkdown(main, url) }
        }

        for (const [route, meta] of Object.entries(routes)) {
          const name = route === '/' ? 'index' : route.slice(1)
          const { html, md } = render(route, name, meta)
          write(`${name}.html`, html)
          // GitHub Pages serves both `/about` (about.html) and `/about/` (about/index.html).
          if (route !== '/') write(`${name}/index.html`, html)
          write(`${name}.md`, md)
        }

        const { html, md } = render('/404', '404', notFound)
        write(
          '404.html',
          html
            .replace(/ *<link rel="(canonical|alternate)"[^>]*>\n/g, '')
            .replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>'),
        )
        write('404.md', md)

        const lastmod = new Date().toISOString().slice(0, 10)
        const urls = Object.keys(routes).map(
          (route) => `  <url><loc>${SITE_URL}${route}</loc><lastmod>${lastmod}</lastmod></url>`,
        )
        write(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
        )
      } finally {
        await server.close()
      }
    },
  }
}
