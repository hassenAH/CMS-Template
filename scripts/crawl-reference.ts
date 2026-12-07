/**
 * Reference crawl (M0).
 *
 * Visits every same-origin page of the reference site, scrolls it fully so lazy/scroll-triggered
 * content mounts, then records per page: title, meta, visible text, images, background images and
 * fonts. Downloads every image (original resolution) and font into reference/assets/.
 *
 * Output:
 *   reference/inventory.json        machine-readable inventory (committed)
 *   reference/content/<route>.txt   visible text per page (committed, used to write seed data)
 *   reference/assets/{images,fonts} downloaded binaries (git-ignored)
 *
 * Usage: pnpm reference:crawl [--no-download]
 */
import { chromium, type Page } from '@playwright/test'
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ORIGIN = 'https://quadro-template.framer.website'
const OUT = path.resolve('reference')
const MAX_PAGES = 80
const DOWNLOAD = !process.argv.includes('--no-download')

type PageRecord = {
  route: string
  status: number | null
  title: string
  description: string | null
  ogImage: string | null
  height: number
  images: { src: string; alt: string; width: number; height: number }[]
  backgroundImages: string[]
  links: string[]
}

/** Framer serves resized variants via query params; the bare URL is the original upload. */
const originalUrl = (url: string) => {
  const u = new URL(url)
  if (u.hostname === 'framerusercontent.com') u.search = ''
  return u.toString()
}

const routeToFile = (route: string) =>
  (route === '/'
    ? 'home'
    : decodeURIComponent(route)
        .replace(/^\//, '')
        .replace(/[^\w.-]+/g, '_')
        // Windows can't handle names ending in "." (several article slugs do).
        .replace(/\.+$/, '')) + '.txt'

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, document.documentElement.scrollHeight)
    await new Promise((r) => setTimeout(r, 600))
  })
}

async function capture(page: Page, route: string): Promise<{ record: PageRecord; text: string }> {
  const response = await page.goto(ORIGIN + route, { waitUntil: 'networkidle', timeout: 60_000 })
  await page.waitForTimeout(1500) // page-transition overlay
  await scrollThrough(page)

  const data = await page.evaluate(() => {
    const meta = (sel: string) => document.querySelector<HTMLMetaElement>(sel)?.content ?? null
    const images = [...document.querySelectorAll('img')].map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      width: img.naturalWidth,
      height: img.naturalHeight,
    }))
    const backgroundImages = [
      ...new Set(
        [...document.querySelectorAll<HTMLElement>('*')]
          .map((el) => getComputedStyle(el).backgroundImage)
          .flatMap((bg) => [...bg.matchAll(/url\("?(.*?)"?\)/g)].map((m) => m[1]))
          .filter((u) => u.startsWith('http')),
      ),
    ]
    const links = [...document.querySelectorAll('a[href]')].map(
      (a) => (a as HTMLAnchorElement).href,
    )
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      ogImage: meta('meta[property="og:image"]'),
      height: document.documentElement.scrollHeight,
      images,
      backgroundImages,
      links,
      text: document.body.innerText,
    }
  })

  const { text, ...rest } = data
  return { record: { route, status: response?.status() ?? null, ...rest }, text }
}

async function download(url: string, dir: string) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const base = path.basename(new URL(url).pathname) || createHash('sha1').update(url).digest('hex')
  await writeFile(path.join(dir, base), buf)
  return { file: base, bytes: buf.length }
}

async function main() {
  await mkdir(path.join(OUT, 'content'), { recursive: true })

  const browser = await chromium.launch()
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  // tsx (esbuild keepNames) wraps functions in __name(); define it in the page so evaluate() works.
  await context.addInitScript('globalThis.__name = (fn) => fn')
  const page = await context.newPage()

  const fontUrls = new Set<string>()
  page.on('response', (res) => {
    const url = res.url()
    if (/\.(woff2?|ttf|otf)(\?|$)/.test(url)) fontUrls.add(url)
  })

  const queue = ['/']
  const seen = new Set(queue)
  const pages: PageRecord[] = []

  while (queue.length && pages.length < MAX_PAGES) {
    const route = queue.shift()!
    process.stdout.write(`→ ${decodeURIComponent(route)} … `)
    try {
      const { record, text } = await capture(page, route)
      pages.push(record)
      await writeFile(path.join(OUT, 'content', routeToFile(route)), text)
      console.log(`${record.status} · ${record.images.length} img · ${record.height}px`)

      for (const href of record.links) {
        const u = new URL(href)
        if (u.origin !== ORIGIN) continue
        const r = u.pathname.replace(/\/$/, '') || '/'
        if (!seen.has(r)) {
          seen.add(r)
          queue.push(r)
        }
      }
    } catch (err) {
      console.log(`failed: ${(err as Error).message}`)
    }
  }
  await browser.close()

  const imageUrls = [
    ...new Set(
      pages
        .flatMap((p) => [...p.images.map((i) => i.src), ...p.backgroundImages, p.ogImage ?? ''])
        .filter((u) => u.startsWith('http'))
        .map(originalUrl),
    ),
  ].sort()

  const externalLinks = [
    ...new Set(pages.flatMap((p) => p.links).filter((l) => !l.startsWith(ORIGIN))),
  ].sort()

  const downloads: Record<string, { file?: string; bytes?: number; error?: string }> = {}
  if (DOWNLOAD) {
    const imgDir = path.join(OUT, 'assets', 'images')
    const fontDir = path.join(OUT, 'assets', 'fonts')
    await mkdir(imgDir, { recursive: true })
    await mkdir(fontDir, { recursive: true })
    for (const [urls, dir] of [
      [imageUrls, imgDir],
      [[...fontUrls], fontDir],
    ] as const) {
      for (const url of urls) {
        try {
          downloads[url] = await download(url, dir)
        } catch (err) {
          downloads[url] = { error: (err as Error).message }
        }
      }
    }
  }

  const inventory = {
    origin: ORIGIN,
    capturedAt: new Date().toISOString(),
    viewport: '1440x900',
    pages: pages.map(({ links: _links, ...p }) => ({
      ...p,
      images: p.images.map((i) => ({ ...i, src: originalUrl(i.src) })),
    })),
    images: imageUrls,
    fonts: [...fontUrls].sort(),
    externalLinks,
    downloads,
  }
  await writeFile(path.join(OUT, 'inventory.json'), JSON.stringify(inventory, null, 2))

  const failed = Object.values(downloads).filter((d) => d.error).length
  console.log(
    `\n${pages.length} pages · ${imageUrls.length} images · ${fontUrls.size} fonts` +
      (DOWNLOAD ? ` · ${Object.keys(downloads).length - failed} downloaded, ${failed} failed` : ''),
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
