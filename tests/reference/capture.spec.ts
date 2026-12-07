import { test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { mkdir, rename } from 'node:fs/promises'
import path from 'node:path'

const ORIGIN = 'https://quadro-template.framer.website'
const OUT = path.resolve('reference')
const WIDTHS = [390, 810, 1200, 1440, 1600] as const
const HEIGHT = 900

/** Pages whose motion we review frame by frame in M3. */
const RECORD = [
  { route: '/', widths: [1440, 390] },
  { route: '/services', widths: [1440] },
  { route: '/about', widths: [1440] },
  { route: '/stories', widths: [1440] },
  { route: '/stories/brian', widths: [1440] },
  { route: '/insights', widths: [1440] },
] as const

const inventory = JSON.parse(readFileSync(path.join(OUT, 'inventory.json'), 'utf8')) as {
  pages: { route: string }[]
}
const routes = inventory.pages.map((p) => p.route)

// Trailing dots are stripped: Windows can't handle folder names ending in "." (several article slugs do).
const slug = (route: string) =>
  route === '/'
    ? 'home'
    : decodeURIComponent(route)
        .replace(/^\//, '')
        .replace(/[^\w.-]+/g, '_')
        .replace(/\.+$/, '')

/** Hide the template-marketing badges ("Get this template", "Made in Framer"): not part of the rebuild. */
async function hideBadges(page: Page) {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll<HTMLElement>('body *')) {
      if (el.children.length) continue
      const text = el.textContent?.trim() ?? ''
      if (text !== 'Get this template' && !text.startsWith('Create a free website with Framer')) continue
      let node: HTMLElement | null = el
      while (node && getComputedStyle(node).position !== 'fixed') node = node.parentElement
      if (node) node.style.setProperty('display', 'none', 'important')
    }
  })
  await page.addStyleTag({ content: '#__framer-badge-container { display: none !important; }' })
}

/**
 * Framer replays scroll animations when elements leave the viewport, so one full-page screenshot
 * shows half-hidden sections. Instead we wheel-scroll one viewport at a time and capture each frame:
 * that is exactly what a visitor sees, including pinned/sticky scenes.
 * Output: reference/screenshots/<width>/<page>/<nn>.jpg
 */
for (const route of routes) {
  for (const width of WIDTHS) {
    test(`frames ${route} @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: HEIGHT })
      await page.goto(ORIGIN + route, { waitUntil: 'networkidle' })
      await page.waitForTimeout(1800) // page-transition overlay + hero intro
      await hideBadges(page)

      const dir = path.join(OUT, 'screenshots', String(width), slug(route))
      await mkdir(dir, { recursive: true })

      const shoot = (i: number) =>
        page.screenshot({
          path: path.join(dir, `${String(i).padStart(2, '0')}.jpg`),
          type: 'jpeg',
          quality: 70,
        })

      let frame = 0
      await shoot(frame++)
      for (let guard = 0; guard < 80; guard++) {
        const before = await page.evaluate(() => window.scrollY)
        // Several small wheel ticks so scroll-linked effects interpolate instead of jumping.
        for (let i = 0; i < 6; i++) {
          await page.mouse.wheel(0, HEIGHT / 6)
          await page.waitForTimeout(40)
        }
        await page.waitForTimeout(900) // let reveals finish
        const after = await page.evaluate(() => window.scrollY)
        if (after <= before) break // reached the bottom
        await shoot(frame++)
      }
    })
  }
}

for (const { route, widths } of RECORD) {
  for (const width of widths) {
    test(`video ${route} @${width}`, async ({ browser }) => {
      const dir = path.join(OUT, 'videos')
      await mkdir(dir, { recursive: true })
      const context = await browser.newContext({
        viewport: { width, height: HEIGHT },
        recordVideo: { dir, size: { width, height: HEIGHT } },
      })
      const page = await context.newPage()
      await page.goto(ORIGIN + route, { waitUntil: 'networkidle' })
      await page.waitForTimeout(2000) // capture the load transition
      // Wheel scrolling (not scrollTo) so Framer's scroll-linked effects play as a visitor sees them.
      const total = await page.evaluate(() => document.documentElement.scrollHeight)
      for (let y = 0; y < total; y += 120) {
        await page.mouse.wheel(0, 120)
        await page.waitForTimeout(60)
      }
      await page.waitForTimeout(1000)
      const video = page.video()
      await context.close()
      if (video) await rename(await video.path(), path.join(dir, `${slug(route)}@${width}.webm`))
    })
  }
}
