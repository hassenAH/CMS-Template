import { defineConfig } from '@playwright/test'

/**
 * Captures the reference site (not our app): full-page screenshots of every crawled route at the
 * five fidelity breakpoints, plus scroll recordings of the motion-heavy pages.
 * Run `pnpm reference:crawl` first (it produces reference/inventory.json).
 */
export default defineConfig({
  testDir: './tests/reference',
  timeout: 180_000,
  fullyParallel: true,
  workers: 4,
  reporter: 'list',
  use: {
    browserName: 'chromium',
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
  },
})
