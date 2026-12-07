import { type DesignTokens, type Responsive, type TypeStyle } from './design-tokens'

type Tier = 'base' | 'md' | 'lg' | 'xl'
const TIERS: Tier[] = ['base', 'md', 'lg', 'xl']

/** One CSS variable, with a value per breakpoint tier (base is always set). */
type Var = { name: string; values: Partial<Record<Tier, string>> & { base: string } }

/** camelCase → kebab-case */
const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

const fixed = (name: string, value: string): Var => ({ name, values: { base: value } })

function responsive(name: string, value: Responsive, unit = 'px'): Var {
  if (typeof value === 'number') return fixed(name, `${value}${unit}`)
  const values: Var['values'] = { base: `${value.base}${unit}` }
  for (const tier of ['md', 'lg', 'xl'] as const) {
    const v = value[tier]
    if (v !== undefined) values[tier] = `${v}${unit}`
  }
  return { name, values }
}

function typeVars(key: string, t: TypeStyle): Var[] {
  const p = `--q-type-${kebab(key)}`
  return [
    responsive(`${p}-size`, t.size),
    fixed(`${p}-lh`, String(t.lineHeight)),
    fixed(`${p}-ls`, `${t.tracking ?? 0}em`),
    fixed(`${p}-weight`, String(t.weight)),
    fixed(`${p}-transform`, t.transform ?? 'none'),
  ]
}

/** Flattens tokens into CSS custom properties. */
export function tokensToVars(tokens: DesignTokens): Var[] {
  const vars: Var[] = []

  for (const [k, v] of Object.entries(tokens.color)) vars.push(fixed(`--q-color-${kebab(k)}`, v))
  vars.push(fixed('--q-font-sans', tokens.font.sans))
  for (const [k, v] of Object.entries(tokens.type)) vars.push(...typeVars(k, v as TypeStyle))

  vars.push(fixed('--q-space-unit', `${tokens.spaceUnit}px`))
  vars.push(fixed('--q-container-max', `${tokens.layout.containerMax}px`))
  vars.push(responsive('--q-container-gutter', tokens.layout.containerGutter))
  vars.push(responsive('--q-header-padding', tokens.layout.headerPadding))
  vars.push(responsive('--q-section-py', tokens.layout.sectionPaddingY))

  for (const [k, v] of Object.entries(tokens.radius))
    vars.push(fixed(`--q-radius-${kebab(k)}`, `${v}px`))
  for (const [k, v] of Object.entries(tokens.shadow)) vars.push(fixed(`--q-shadow-${kebab(k)}`, v))
  for (const [k, v] of Object.entries(tokens.border))
    vars.push(fixed(`--q-border-${kebab(k)}`, `${v}px`))

  for (const [k, v] of Object.entries(tokens.motion.duration))
    vars.push(fixed(`--q-duration-${kebab(k)}`, `${v}s`))
  for (const [k, v] of Object.entries(tokens.motion.ease))
    vars.push(fixed(`--q-ease-${kebab(k)}`, v))
  vars.push(fixed('--q-marquee-duration', `${tokens.motion.marquee}s`))

  return vars
}

/**
 * `:root{…}` plus one media query per breakpoint that has overrides, ready for a <style> tag.
 * `selector` lets a preview scope the tokens to a subtree (used by the admin's live token preview).
 */
export function tokensToCss(tokens: DesignTokens, selector = ':root'): string {
  const vars = tokensToVars(tokens)
  const block = (tier: Tier) =>
    vars
      .filter((v) => v.values[tier] !== undefined)
      .map((v) => `${v.name}:${v.values[tier]};`)
      .join('')

  let css = `${selector}{${block('base')}}`
  for (const tier of TIERS.slice(1)) {
    const body = block(tier)
    if (body)
      css += `@media (min-width:${tokens.breakpoint[tier as 'md' | 'lg' | 'xl']}px){${selector}{${body}}}`
  }
  return css
}
