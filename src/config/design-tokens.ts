/**
 * Design tokens: the single source of truth for every visual value on the site.
 *
 * Flow: these defaults (+ CMS overrides, from M4) → tokensToCss() → CSS variables injected in the
 * root layout → Tailwind theme (src/styles/globals.css) and typography utilities.
 * Components never hard-code values; they use Tailwind classes or var(--q-…).
 *
 * Values are measured from the reference site (see PROJECT_PLAN.md §1.3).
 * Sizes are in px. Like the reference (built in Framer), values change per breakpoint rather than
 * scaling fluidly: a number applies everywhere; { base, md, lg, xl } sets values from each breakpoint up
 * (md ≥ 810px tablet, lg ≥ 1200px desktop, xl ≥ 1600px).
 */

export type Responsive = number | { base: number; md?: number; lg?: number; xl?: number }

export type TypeStyle = {
  size: Responsive
  /** Unitless multiple of the font size. */
  lineHeight: number
  /** em */
  tracking?: number
  weight: 400 | 500 | 600 | 700 | 800 | 900
  transform?: 'uppercase' | 'none'
}

export const designTokens = {
  color: {
    accent: '#ff595c',
    accentContrast: '#ffffff',
    background: '#ffffff',
    /** Pale blue: watermarks, giant numbers, light surfaces. */
    surface: '#ecf2f7',
    /** Blue-grey section background ("Dealing with…"). */
    fog: '#9babba',
    /** Base of the gradient bands (testimonials, services, page heroes). */
    steel: '#6d97ba',
    text: '#000000',
    textBody: '#333333',
    textMuted: '#626670',
    /** 70% black: secondary copy on light backgrounds. */
    textSubtle: 'rgba(0, 0, 0, 0.7)',
    textInverse: '#ffffff',
    textInverseMuted: 'rgba(255, 255, 255, 0.7)',
    /** Navy 25%: hairlines, eyebrow labels, translucent cards on gradients. */
    line: 'rgba(0, 37, 69, 0.25)',
    lineInverse: 'rgba(255, 255, 255, 0.4)',
    overlay: '#000000',
  },

  font: {
    /** Loaded with next/font in src/app/(site)/fonts.ts; the CSS variable it exposes is referenced here. */
    sans: 'var(--font-figtree), "Figtree", ui-sans-serif, system-ui, sans-serif',
  },

  type: {
    displayXl: {
      size: { base: 64, lg: 160 },
      lineHeight: 0.8,
      tracking: -0.04,
      weight: 900,
      transform: 'uppercase',
    },
    displayL: {
      size: { base: 44, lg: 104 },
      lineHeight: 0.9,
      tracking: -0.04,
      weight: 900,
      transform: 'uppercase',
    },
    displayM: {
      size: { base: 32, lg: 58 },
      lineHeight: 1,
      tracking: -0.02,
      weight: 900,
      transform: 'uppercase',
    },
    displayS: {
      size: { base: 26, lg: 42 },
      lineHeight: 1.1,
      tracking: -0.02,
      weight: 900,
      transform: 'uppercase',
    },
    displayXs: {
      size: { base: 22, lg: 28 },
      lineHeight: 1.1,
      tracking: -0.01,
      weight: 900,
      transform: 'uppercase',
    },
    titleL: { size: { base: 30, lg: 50 }, lineHeight: 1, tracking: -0.02, weight: 500 },
    titleM: { size: { base: 26, lg: 38 }, lineHeight: 1.1, tracking: -0.02, weight: 500 },
    titleS: { size: { base: 22, lg: 28 }, lineHeight: 1.1, tracking: -0.01, weight: 500 },
    lead: { size: { base: 18, lg: 21 }, lineHeight: 1.4, weight: 500 },
    bodyL: { size: { base: 16, lg: 17 }, lineHeight: 1.5, weight: 500 },
    body: { size: 15, lineHeight: 1.5, weight: 500 },
    bodyS: { size: 14, lineHeight: 1.5, weight: 500 },
    caption: { size: 12, lineHeight: 1.5, weight: 500 },
    link: { size: 17, lineHeight: 1.5, weight: 700 },
    input: { size: 18, lineHeight: 1.2, weight: 500 },
    label: { size: 14, lineHeight: 0.9, tracking: 0.04, weight: 800, transform: 'uppercase' },
    eyebrow: { size: 12, lineHeight: 0.9, tracking: 0.04, weight: 800, transform: 'uppercase' },
    logo: { size: 24, lineHeight: 0.9, tracking: -0.02, weight: 900, transform: 'uppercase' },
    menu: { size: 24, lineHeight: 1.1, tracking: -0.01, weight: 900, transform: 'uppercase' },
    watermark: {
      size: { base: 210, md: 380 },
      lineHeight: 0.8,
      tracking: -0.02,
      weight: 900,
      transform: 'uppercase',
    },
  } satisfies Record<string, TypeStyle>,

  /** Base unit for the Tailwind spacing scale (p-4 = 4 × unit). */
  spaceUnit: 4,

  layout: {
    /** Content width measured on the reference: 1140px (gutter 20 phone, 30 from tablet up). */
    containerMax: 1140,
    containerGutter: { base: 20, md: 30 } as Responsive,
    headerPadding: { base: 20, lg: 28 } as Responsive,
    sectionPaddingY: { base: 100, lg: 240 } as Responsive,
  },

  radius: {
    sm: 8,
    md: 10,
    lg: 20,
    pill: 999,
  },

  shadow: {
    card: '0 30px 60px -20px rgba(0, 37, 69, 0.25)',
  },

  border: {
    hairline: 1,
    rule: 2,
  },

  /** Static: CSS media queries can't read variables. Changing these needs a rebuild (globals.css). */
  breakpoint: {
    md: 810,
    lg: 1200,
    xl: 1600,
  },

  motion: {
    duration: { fast: 0.2, base: 0.4, slow: 0.8, page: 1 },
    ease: {
      out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    },
    /** Seconds for one full loop of the footer wordmark marquee. */
    marquee: 30,
  },
} as const

/** Widens the literal values (`as const`) so overrides from the CMS can be any string/number. */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer U)[]
      ? readonly Widen<U>[]
      : { readonly [K in keyof T]: Widen<T[K]> }

/** Same keys as the defaults, any values: what tokensToCss accepts (defaults or CMS-merged). */
export type DesignTokens = Widen<typeof designTokens>
