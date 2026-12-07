import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { designTokens } from '@/config/design-tokens'
import { tokensToCss, tokensToVars } from '@/config/tokens-to-css'

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)
const globalsCss = readFileSync(path.resolve(__dirname, '../../src/styles/globals.css'), 'utf8')

describe('design tokens', () => {
  it('has a type-* utility in globals.css for every type token', () => {
    const missing = Object.keys(designTokens.type).filter(
      (key) => !globalsCss.includes(`@utility type-${kebab(key)} {`),
    )
    expect(missing).toEqual([])
  })

  it('only references --q-* variables that the token pipeline emits', () => {
    const emitted = new Set(tokensToVars(designTokens).map((v) => v.name))
    const used = new Set([...globalsCss.matchAll(/var\((--q-[a-z0-9-]+)/g)].map((m) => m[1]))
    const unknown = [...used].filter((name) => !emitted.has(name))
    expect(unknown).toEqual([])
  })

  it('emits a :root block plus one media query per breakpoint tier in use', () => {
    const css = tokensToCss(designTokens)
    expect(css.startsWith(':root{')).toBe(true)
    expect(css).toContain(`@media (min-width:${designTokens.breakpoint.md}px)`)
    expect(css).toContain(`@media (min-width:${designTokens.breakpoint.lg}px)`)
  })

  it('changing a token changes the emitted CSS', () => {
    const changed = { ...designTokens, color: { ...designTokens.color, accent: '#123456' } }
    expect(tokensToCss(changed)).toContain('--q-color-accent:#123456')
  })
})
