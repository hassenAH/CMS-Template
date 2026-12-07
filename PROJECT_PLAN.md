# Quadro Rebuild — Next.js Website + CMS

**Status:** Planning (Phase 1–3). No code yet. Waiting for approval.
**Reference:** https://quadro-template.framer.website (analysed 7 Dec 2026, at 1440×900 and 375×812)

---

## 0. Read this first: licensing

The reference is a **paid Framer template** ("Get this template — from $129", sold via Polar/Templatoria, credited to Anton Drukarov). Its design, copy and images are covered by that template's license, and the photos may be licensed stock with their own terms.

Before we copy any images or text, please confirm one of these:

1. You bought the template, and its license allows using the design and assets outside Framer (in a self-hosted Next.js build), **or**
2. We build the exact layout and motion, but ship with **placeholder content and images** that you replace with your own.

The plan works either way. The seed script (Milestone 5) only changes where content comes from. Until you confirm, I'll treat all reference content as **dev-only placeholders**.

**Leave out of the rebuild:** the floating "Get this template" badge and the "Made in Framer" badge. They are marketing for the template, not part of the site.

---

## 1. Reference website analysis

### 1.1 Sitemap

| Route                                                                  | Type              | Notes                                                     |
| ---------------------------------------------------------------------- | ----------------- | --------------------------------------------------------- |
| `/`                                                                    | Home              | 17 sections, about 18,600 px tall at 1440                 |
| `/services`                                                            | Static page       | Detailed service cards, fit comparison, process           |
| `/about`                                                               | Static page       | Manifesto, "Meet Clara", approach, stats                  |
| `/stories`                                                             | Collection index  | 5 client stories, alternating split layout                |
| `/stories/[slug]`                                                      | Collection detail | brian, elena, nadia, maya, daniel                         |
| `/insights`                                                            | Collection index  | 7 articles, alternating image/text rows                   |
| `/insights/[slug]`                                                     | Collection detail | Long-form article: date, read time, hero image, rich text |
| `/contact`                                                             | Static page       | Form + FAQ                                                |
| `/404`                                                                 | Error page        | "Page not found." on a big "404" watermark                |
| `/legal/privacy-policy`, `/legal/terms-of-use`, `/legal/cookie-policy` | Legal (rich text) | Big title, intro, "Last updated", H2 sections             |

Global pieces: a fixed header, a full-screen menu overlay (on tablet and mobile), the footer (newsletter, sitemap, legal, credit, giant "QUADRO" wordmark), and a full-screen page-transition overlay.

### 1.2 Section inventory, by page

**Home**

1. **Hero puzzle.** A full-bleed photo cut into a **4×3 grid of 12 draggable tiles** (buttons "Tile 1…12"), with thin white grid lines over it. Text: "Your career feels like ~~a puzzle?~~" (the phrase sits on a coral highlight), then the huge display line "NOW / IT'S A PLAN." Below that: a paragraph, a "GET STARTED" pill, and the hint "Drag the tiles. Quadro will help you sort it out." with an icon.
2. **"Dealing with too many career decisions at once?"** A sticky display headline on a blue-grey (`#9babba`) background. Three white **rotated cards** ("I've outgrown my role", "I know I'm capable of more", "I have too many options") scroll up and stack over it. "TOO" gets a coral highlight.
3. **Vertical-bar wipe.** Columns sweep in to change the background from blue-grey to white.
4. **"What we work on."** The label "Turn career uncertainty into **clear direction.**" (split into letters for the reveal), then 4 numbered blocks (Clarity, Positioning, Transition, Strategy). Each has a giant pale-blue number (1–4, about 560–600 px) behind it and a coral rule under the title. The numbers count and scroll in a pinned sequence.
5. **Outcomes.** A giant "OUTCOMES —" marquee (480 px, pale blue) behind 3 columns (Clear **Priorities** / Stronger **Story** / Practical **Plan**), each with an icon and a coral second line.
6. **CTA.** "READY TO MAKE YOUR **NEXT MOVE?**" with a paragraph and "START A CONVERSATION".
7. **Testimonial (Brian).** Full-bleed gradient (steel blue to coral bottom-left), with the person photo on the right. Tags (Career Transition / Strategy / Positioning). A 58 px uppercase quote with a coral vertical bar; the **quote fills in word by word as you scroll**. Then name, role and "READ FULL STORY".
8. **Services.** "CHOOSE **THE SUPPORT** THAT FITS WHERE YOU ARE RIGHT NOW." on the same gradient, with 3 tall translucent cards (90 Minutes / 4 Weeks / 3 Months, title, description, "From $…", "BOOK NOW"). Faint vertical column lines run across the section.
9. **Process.** "A CLEAR PROCESS FROM UNCERTAINTY TO **ACTION.**" over a giant "THE PROCESS" watermark, with 4 columns (01–04) split by coral vertical rules.
10. **About teaser.** Left: "Career advice is everywhere. **Good career decisions** are harder to find." with a paragraph and "MORE ABOUT US". Right: a stack of rotated photo cards.
11. **Stats.** 350+ / 78% / 12 / 42, with labels.
12. **Reviews and social.** An avatar stack with "+93", "Excellent 4.9 out of 5", a Trustpilot logo, "Prefer to chat first? Send us an email…", and 4 social icons.
13. **Insights teaser.** "**THOUGHTS** ON BUILDING A CAREER." with 2 articles in an offset image/text layout, then "BROWSE INSIGHTS".
14. **Testimonial (Elena).** Same component as #7, mirrored (photo on the right).
15. **Contact form.** "START WITH **A CONVERSATION.**" Fields: Name, Email, Message (textarea), "What are you interested in?" (4 options), newsletter opt-in, privacy note, "SEND INQUIRY". Translucent inputs on the gradient.
16. **FAQ.** "A FEW THINGS PEOPLE USUALLY ASK **BEFORE WE START.**" An accordion of 8 questions in 2 columns with "+" icons, then a mailto line.
17. **Newsletter**, then the **footer.**

**Services:** page hero ("CHOOSE YOUR **SUPPORT.**" over a giant "SERVICES /" marquee), 3 detailed service rows (image plus a white card with bullets), "Choose your level of support" (3 icon columns plus long-form copy), the Process block, Reviews, the CTA "READY TO MOVE FORWARD?", the Nadia testimonial, the Contact form, FAQ, Newsletter.

**About:** page hero (watermark "ABOUT /"), a manifesto quote with the word fill, two body paragraphs, "Meet Clara" (long copy with a coral-rule pull quote and rotated photo stack), "A CLEARER WAY FORWARD" with 3 approach columns, Stats, the CTA "BRING THE QUESTION…", the Daniel testimonial, the Services teaser, the Insights teaser, Newsletter.

**Stories index:** page hero (watermark "STORIES /"), 5 full-bleed alternating split rows (photo on one side, name, role, tags, summary and "READ FULL STORY" on the other), CTA, Insights teaser.

**Story detail:** a "MEET BRIAN" marquee intro and tags, a sticky portrait with the copy scrolling beside it (The starting point / What changed / quote / The outcome), "MORE STORIES" with "VIEW ALL STORIES", Insights teaser.

**Insights index:** page hero, then 7 article rows alternating image left and right (coral image-reveal wipe).

**Article:** date · read time, an uppercase H1, a lede, a full-width image, a rich-text body (H2s and paragraphs).

**Contact:** page hero ("LET'S **TALK.**", watermark "CONTACT /") with the form in the hero, then FAQ.

### 1.3 Visual system (pulled from the live CSS)

**Colors.** Framer tokens, with the names we'll give them:

| Token      | Value                                                | Use                                            |
| ---------- | ---------------------------------------------------- | ---------------------------------------------- |
| `white`    | `#ffffff`                                            | Page background, light text                    |
| `accent`   | `#ff595c`                                            | Coral: highlights, CTAs, rules, emphasis words |
| `white-70` | `#ffffffb3`                                          | Muted text on dark/gradient                    |
| `black`    | `#000000`                                            | Primary text, menu overlay, transition overlay |
| `black-70` | `#000000b3`                                          | Muted text on light                            |
| `steel`    | `#6d97ba`                                            | Gradient base (testimonials, services)         |
| `ice`      | `#ecf2f7`                                            | Giant watermark numbers/words, light surfaces  |
| `navy-25`  | `#00254540`                                          | Translucent cards/inputs on the gradient       |
| `ink`      | `#333333`                                            | Body text                                      |
| `slate`    | `#626670`                                            | Secondary text, dates                          |
| `fog`      | `#9babba`                                            | "Dealing with…" section background             |
| (misc)     | `rgba(255,255,255,.4)`, `rgba(0,0,0,.04)`, `#0a0f05` | Borders, hover fills, footer                   |

Gradient sections use a steel-blue base with a warm coral glow in the bottom-left corner. This is probably a photo or mesh background; the exact recipe gets sampled in M2.

**Typography.** **Figtree** (Google Fonts) at weights 500, 700, 800 and 900 does almost everything. Inter Display shows up only in the Trustpilot widget; Inter only in the Framer badge.

| Role                       | Size / line height / tracking | Weight     | Case              |
| -------------------------- | ----------------------------- | ---------- | ----------------- |
| Hero display               | 160 / 128 / −6.4px (−0.04em)  | 900        | UPPER             |
| Section display (H2)       | 104 / 93.6 / −4.16px          | 900        | UPPER             |
| Section heading (H3)       | 58 / 58 / −1.16px             | 900        | UPPER             |
| Quote                      | 58 / 58 / −1.16px             | 900        | UPPER             |
| Card title / hero sub      | 50 / 50 / −1px                | 500        | Sentence          |
| Newsletter heading         | 42 / 46.2 / −0.84px           | 900        | UPPER             |
| Feature title              | 38 / 41.8 / −0.76px           | 500        | Sentence          |
| Small display (CTA, steps) | 28 / 30.8 / −0.28px           | 900 or 500 | UPPER or sentence |
| Article card title         | 21 / 29.4                     | 500        | Sentence          |
| Input text                 | 18 / 21.6                     | 500        | —                 |
| Body L                     | 17 / 25.5                     | 500        | —                 |
| Body                       | 15 / 22.5                     | 500        | —                 |
| Body S                     | 14 / 21                       | 500        | —                 |
| Button label               | 14 / 12.6 / +0.56px           | 800        | UPPER             |
| Eyebrow / pill label       | 12 / 10.8 / +0.48px           | 800        | UPPER             |
| Tag / meta                 | 12 / 18                       | 500        | —                 |
| Watermarks                 | 380–600 / 0.8–0.9 / −0.05em   | 900        | UPPER             |
| Footer wordmark            | Full width, about 24vw        | 900        | UPPER             |

Patterns: display text uses about 0.8–0.9 line height and about −0.04em tracking. Body text uses 1.5 line height. Emphasis is either **coral text** or a **coral highlight block** behind white text.

**Radii:** `999px` (pill buttons, eyebrow chips), `20px` (cards), `8–11px` (inputs, small cards, tags), `200px` (avatars).

**Breakpoints** (Framer's): `≥1600` XL, `1200–1599` desktop, `810–1199` tablet, `<810` mobile. The header shows inline links from 1200 up. Below that it shows a "MENU" pill that opens a full-screen black overlay with centered uppercase links and a "LET'S TALK" pill.

**Layout:** full-bleed sections. Content sits in a centered container, about 1200 px wide with roughly 40 px gutters on desktop and 20 px on mobile. Thin vertical **grid lines** (4–5 columns) appear as decoration on the gradient sections and in transitions. Generous vertical rhythm: section padding is about 160–200 px on desktop and about 80–100 px on mobile.

**Components:** pill buttons (coral filled, white filled, dark filled), eyebrow chip (pale pill), tag chip, header (transparent over hero; logo and links change color by section), rotated stacked cards, giant watermark text, numbered feature, testimonial band, translucent service card, process column, stats row, avatar stack, social icons, FAQ accordion item, form inputs (translucent on dark, outlined on light), checkbox/radio, newsletter inline form, footer.

### 1.4 Animations and interactions

| #   | Effect                                                                                                   | Where                                                                  | How we'll build it                                                                                                           |
| --- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| A1  | **Page transition**: full black overlay, then vertical columns wipe away                                 | Every route change and first load                                      | GSAP timeline in a client `TransitionProvider` wrapping the App Router (intercept link clicks, cover, navigate, reveal)      |
| A2  | **Hero tile puzzle**: 12 draggable image tiles that snap back into the grid; settles into the full image | Home hero                                                              | Custom component; Pointer Events with GSAP `Draggable` + `InertiaPlugin` (free since GSAP 3.13), keyboard-accessible buttons |
| A3  | **Display text reveal**: lines/letters rise from a mask                                                  | All big headings (per-letter DOM confirms this)                        | GSAP `SplitText` + ScrollTrigger, through a shared `<RevealText>`                                                            |
| A4  | **Highlight block grow**: coral box scales in behind a word                                              | "a puzzle?", "TOO", "THE SUPPORT", "TALK."                             | GSAP `scaleX` from the left, after the text reveal                                                                           |
| A5  | **Sticky stacked cards**: rotated cards scroll over a pinned headline                                    | Home "Dealing with…", About photo stacks                               | ScrollTrigger `pin` + scrub                                                                                                  |
| A6  | **Column wipe** between background colors                                                                | Home after "Dealing with…"                                             | ScrollTrigger scrub on 4–5 bar elements                                                                                      |
| A7  | **Pinned numbered features**: giant numbers swap 1→4                                                     | Home "What we work on"                                                 | ScrollTrigger pin + scrub timeline                                                                                           |
| A8  | **Marquee / scroll-linked watermark**                                                                    | "OUTCOMES —", "SERVICES /", "ABOUT /", "MEET BRIAN", footer "QUADRO —" | Infinite marquee (CSS or GSAP), with speed/direction tied to scroll velocity                                                 |
| A9  | **Quote word fill**: words go from low opacity to full as you scroll                                     | Testimonials, About manifesto                                          | SplitText words + ScrollTrigger scrub                                                                                        |
| A10 | **Image reveal wipe**: a coral panel slides off the image                                                | Insights rows, article cards                                           | GSAP clip-path/scaleY on an overlay, with an image scale from 1.1                                                            |
| A11 | **Parallax** on photos and watermarks                                                                    | Testimonials, story portraits                                          | ScrollTrigger scrub `yPercent`                                                                                               |
| A12 | **Header state**: transparent to solid, text color follows the section theme                             | Global                                                                 | ScrollTrigger on `[data-theme]` sections                                                                                     |
| A13 | **Menu overlay**: fade/slide with staggered links                                                        | Tablet and mobile                                                      | Framer Motion `AnimatePresence`                                                                                              |
| A14 | **FAQ accordion**: height, with the "+" rotating to "×"                                                  | FAQ                                                                    | Framer Motion `layout`/height                                                                                                |
| A15 | **Count-up stats**                                                                                       | Stats row                                                              | GSAP number tween on enter                                                                                                   |
| A16 | **Hover states**: buttons (background/label slide), links (underline), cards (lift/scale image)          | Global                                                                 | CSS transitions using motion tokens                                                                                          |
| A17 | **Smooth scroll**                                                                                        | Global                                                                 | Lenis, driven by GSAP's ticker                                                                                               |

Each of these gets verified in M4 by recording the reference frame by frame (Playwright video at 1440 and 390) and comparing it with ours. Exact timings are still estimates.

**Reduced motion:** with `prefers-reduced-motion: reduce`, Lenis is off, pins and scrub scenes fall back to a static stacked layout, reveals become plain fades (or nothing), marquees stop, and the page transition becomes a 150 ms fade.

### 1.5 Responsive behavior

- **Tablet and mobile:** "MENU" pill plus a full-screen overlay. The hero puzzle stays a grid (fewer or larger tiles; to confirm). Display type drops to about 64–72 px. Three-column grids become one column. The services cards stack. Testimonials become photo above quote. The process becomes a vertical list. FAQ becomes one column.
- Pinned scenes (A5, A7) get a simpler mobile version, because pins inside a mobile viewport are fragile.
- Everything is checked against reference screenshots at **390, 810, 1200, 1440 and 1600+**.

### 1.6 Assets

- **Fonts:** Figtree 500/700/800/900, normal and italic, self-hosted through `next/font/google`.
- **Images:** 14 unique images on Home, plus portraits (5 stories), article images (7), About photos, and service images. The full inventory, about 35–45 files, comes from a crawl script in M0 that collects every `framerusercontent.com` URL across all pages and downloads the original resolution (dropping the `?scale-down-to` parameters).
- **Icons:** about 10 SVG line icons (outcomes, fit levels, drag hint, plus/close, socials: Facebook, Threads, Instagram, YouTube), plus the Trustpilot logo, the Quadro logo mark (coral rotated square plus wordmark), and favicon/OG images.
- **Copy:** every page's text has been captured and becomes the seed data.

---

## 2. Technology stack

| Concern                    | Choice                                                                                                                                                                                                                                                         | Why                                                                                                                                                                                                                                                                    |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework                  | **Next.js 16 (App Router) + React 19 + TypeScript (strict)**                                                                                                                                                                                                   | As requested; RSC for content pages, ISR/on-demand revalidation for CMS updates                                                                                                                                                                                        |
| Styling                    | **Tailwind CSS v4 + CSS variables**                                                                                                                                                                                                                            | v4's `@theme` maps straight onto CSS variables, so tokens live in one place and runtime overrides just work. Complex one-off pieces (puzzle, watermarks) use small CSS Modules                                                                                         |
| CMS                        | **Payload CMS 3** (embedded in the same Next.js app)                                                                                                                                                                                                           | See §2.1                                                                                                                                                                                                                                                               |
| Database                   | **Neon** (serverless Postgres) through Payload's Postgres adapter (`@payloadcms/db-postgres`, Drizzle)                                                                                                                                                         | Payload supports it natively; pooled connections suit serverless; scales to zero on the free tier; a database branch per preview deploy and per developer (no local Docker)                                                                                            |
| Media storage and delivery | **Cloudinary**, through a small custom adapter for `@payloadcms/plugin-cloud-storage` (upload, delete, URL), with signed uploads sent straight from the browser. Images render through a Cloudinary `next/image` loader (or `CldImage` from `next-cloudinary`) | Storage, resizing, format conversion (`f_auto`, `q_auto`), responsive sizes, focal-point/face-aware crops (`g_auto`) and CDN in one service. Survives redeploys. Avoids Netlify function timeouts on large uploads. The free tier covers this site's ~40 images easily |
| Auth                       | **Payload built-in auth** (HTTP-only cookies, roles)                                                                                                                                                                                                           | No extra service; protects `/admin` and API                                                                                                                                                                                                                            |
| Smooth scroll              | **Lenis**                                                                                                                                                                                                                                                      | As requested                                                                                                                                                                                                                                                           |
| Animation                  | **GSAP 3.13+** (ScrollTrigger, SplitText, Draggable, Inertia; all free now) + **Motion** (`motion/react`, formerly Framer Motion) for UI state                                                                                                                 | GSAP for scroll and timeline work, Motion for mount/unmount UI                                                                                                                                                                                                         |
| Forms                      | **React Hook Form + Zod**                                                                                                                                                                                                                                      | As requested; the same Zod schemas validate on the server                                                                                                                                                                                                              |
| Email                      | **Resend** (or SMTP) through Payload's email adapter                                                                                                                                                                                                           | Inquiry notifications, newsletter confirmation                                                                                                                                                                                                                         |
| Testing                    | **Vitest** (units), **Playwright** (e2e plus visual regression against reference screenshots), **axe-core** (a11y)                                                                                                                                             | Fidelity has to be measurable                                                                                                                                                                                                                                          |
| Hosting                    | **Netlify** (app, through its OpenNext-based Next.js runtime) + **Neon** (DB, through Netlify DB or the Neon integration) + **Cloudinary** (media)                                                                                                             | Netlify supports the App Router, server actions, ISR and on-demand revalidation. Netlify DB is built on Neon, so each deploy preview can get its own database branch                                                                                                   |
| Tooling                    | pnpm, ESLint, Prettier, Husky + lint-staged                                                                                                                                                                                                                    |                                                                                                                                                                                                                                                                        |

### 2.1 CMS decision: Payload 3 (recommended)

| Option                                             | Pros                                                                                                                                                                                                                                                                                                                                                  | Cons                                                                                                                                     |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Payload 3, embedded** ✅                      | Runs inside the Next.js app (one repo, one deploy). Code-first TS schemas generate types. Admin UI, media library, roles and auth, drafts/versions, **live preview**, **blocks** (sections you can reorder and toggle), and globals (settings, nav, tokens) all come built in. Custom admin views are React. Self-hosted, so your data stays with you | The admin UI follows Payload's look (themeable); it's a framework to learn                                                               |
| B. Fully custom CMS (Drizzle + custom admin)       | Total control                                                                                                                                                                                                                                                                                                                                         | Months of work re-building auth, media, versioning, editors, previews. Highest maintenance                                               |
| C. Hosted headless (Sanity, Storyblok, Contentful) | Polished editors, visual editing                                                                                                                                                                                                                                                                                                                      | Monthly cost and vendor lock-in. Design-token editing and live token preview still need custom work. Content lives outside your database |

**Recommendation: A.** It covers every CMS requirement out of the box: pages, section blocks with visibility and reorder, media, nav, settings, auth, and preview. That leaves our effort for the two things no CMS gives you: **visual fidelity** and the **design-token editor**, which we build as a custom Payload admin view.

---

## 3. Application architecture

```
Browser ──► Next.js (Netlify)
             ├─ (site) route group   → public pages: RSC fetch via Payload Local API (no HTTP hop)
             │     └─ <ThemeStyle/>  → injects CSS variables from DesignTokens global
             ├─ (payload) route group → /admin (Payload admin UI) + /api (REST/GraphQL)
             └─ Server Actions        → contact + newsletter (Zod-validated → Payload collections → email)
                                   │
                    Payload Local API ──► Neon (content)  +  Cloudinary (media)
```

- **Rendering:** public pages are statically generated, then **revalidated on demand**. A Payload `afterChange` hook calls `revalidateTag()`/`revalidatePath()`, so a publish shows on the site within seconds.
- **Draft preview:** Next.js Draft Mode plus Payload Live Preview, with the preview iframe inside the admin.
- **Section rendering:** each page has a `layout` field (array of blocks). `<RenderBlocks>` maps `blockType` to a React section component. Blocks marked `hidden` are skipped. Components get typed props generated from the Payload config.
- **Separation:** `cms/` holds schemas and hooks, `lib/data/` the typed fetchers, `components/sections/` the presentation (props only, no fetching), `animations/` the motion utilities, `config/` tokens and site constants.
- **Client boundary:** sections are Server Components by default. Animation lives in small client wrappers (`<Reveal>`, `<Pin>`, `<Marquee>`) so the JS bundle stays small.

---

## 4. Folder structure

```
quadro/
├─ src/
│  ├─ app/
│  │  ├─ (site)/
│  │  │  ├─ layout.tsx               # fonts, <ThemeStyle>, Lenis, TransitionProvider, Header, Footer
│  │  │  ├─ page.tsx                 # home → RenderBlocks(page 'home')
│  │  │  ├─ [slug]/page.tsx          # services, about, contact, any new CMS page
│  │  │  ├─ stories/page.tsx
│  │  │  ├─ stories/[slug]/page.tsx
│  │  │  ├─ insights/page.tsx
│  │  │  ├─ insights/[slug]/page.tsx
│  │  │  ├─ legal/[slug]/page.tsx
│  │  │  ├─ not-found.tsx
│  │  │  ├─ sitemap.ts · robots.ts · opengraph-image.tsx
│  │  ├─ (payload)/admin/[[...segments]]/…   # generated by Payload
│  │  ├─ (payload)/api/[...slug]/route.ts
│  │  └─ api/draft/route.ts          # draft mode on/off
│  ├─ cms/
│  │  ├─ payload.config.ts
│  │  ├─ collections/  Users.ts Media.ts Pages.ts Stories.ts Insights.ts Services.ts
│  │  │                Testimonials.ts Faqs.ts LegalPages.ts FormSubmissions.ts Subscribers.ts
│  │  ├─ globals/      SiteSettings.ts Navigation.ts Footer.ts DesignTokens.ts
│  │  ├─ blocks/       one file per section block (schema only)
│  │  ├─ fields/       link.ts, richHeading.ts (text + highlight ranges), seo.ts, button.ts
│  │  ├─ hooks/        revalidate.ts, sendInquiryEmail.ts
│  │  ├─ access/       isAdmin.ts, isEditorOrAdmin.ts
│  │  └─ admin/        DesignTokensView.tsx, Dashboard.tsx, TokenPreview.tsx
│  ├─ components/
│  │  ├─ ui/           Button, Pill, Tag, Input, Checkbox, Accordion, Container, Watermark, Highlight…
│  │  ├─ layout/       Header, MenuOverlay, Footer, PageTransition, GridLines
│  │  ├─ sections/     HeroPuzzle, PageHero, StackedCards, NumberedFeatures, Outcomes, Cta,
│  │  │                Testimonial, ServicesCards, ServicesDetail, FitLevels, Process, AboutSplit,
│  │  │                Stats, Reviews, InsightsTeaser, ContactForm, Faq, Newsletter, RichText,
│  │  │                StoriesList, StoryDetail, InsightsList, ArticleBody, Approach, Manifesto, NotFound
│  │  └─ RenderBlocks.tsx
│  ├─ animations/
│  │  ├─ gsap.ts             # register plugins once, defaults from tokens
│  │  ├─ lenis.tsx           # LenisProvider synced to gsap.ticker + ScrollTrigger
│  │  ├─ useReducedMotion.ts
│  │  ├─ primitives/         Reveal, RevealText, WordFill, Highlight, Pin, Parallax, Marquee, CountUp, ImageReveal
│  │  └─ timelines/          pageTransition.ts, heroPuzzle.ts, stackedCards.ts, numberedFeatures.ts
│  ├─ config/
│  │  ├─ design-tokens.ts    # single source of truth (defaults + types)
│  │  ├─ tokens-to-css.ts    # tokens → CSS variable string
│  │  └─ site.ts             # non-editable constants (breakpoints, routes)
│  ├─ lib/
│  │  ├─ data/               # getPage, getStories, getInsight, getGlobals… (cached, tagged)
│  │  ├─ validation/         # zod schemas shared by forms + server actions
│  │  └─ actions/            # submitInquiry.ts, subscribe.ts
│  ├─ styles/
│  │  ├─ globals.css         # @import "tailwindcss"; @theme bound to var(--…)
│  │  └─ typography.css      # .text-display-xl, .text-eyebrow… utility classes
│  └─ payload-types.ts       # generated
├─ scripts/
│  ├─ crawl-reference.ts     # inventory + download reference assets/text
│  └─ seed.ts                # populate CMS with reference content
├─ tests/  e2e/ visual/ unit/
└─ reference/                # captured screenshots/videos for visual regression (git-lfs)
```

---

## 5. Design-token strategy

**One source of truth with three layers:**

1. **`src/config/design-tokens.ts`**: typed default values taken from the reference.
2. **`DesignTokens` Payload global**: the same shape, editable in the admin. Empty fields fall back to the defaults.
3. **CSS variables**: the root layout (server) merges defaults with CMS overrides, turns the result into a `:root{--color-accent:#ff595c;…}` string, and injects it as a `<style>` tag. That means no flash and no client JS.

Tailwind v4 reads only variables:

```css
@theme {
  --color-accent: var(--q-color-accent);
  --font-sans: var(--q-font-sans);
  --radius-pill: var(--q-radius-pill);
  /* … */
}
```

So `bg-accent`, `rounded-pill` and `text-display-xl` all resolve through the variables. **Change a token and every component updates**, and no component ever hard-codes a value. An ESLint rule (`no-restricted-syntax` on hex literals in `components/`) enforces this.

**Token shape (abridged):**

```ts
export const designTokens = {
  color: {
    accent: '#ff595c',
    accentContrast: '#ffffff',
    background: '#ffffff',
    surface: '#ecf2f7',
    surfaceMuted: '#9babba',
    brandSteel: '#6d97ba',
    overlay: '#00254540',
    text: '#000000',
    textBody: '#333333',
    textMuted: '#626670',
    textInverse: '#ffffff',
    textInverseMuted: '#ffffffb3',
    textSubtle: '#000000b3',
    border: 'rgba(0,0,0,.08)',
    borderInverse: 'rgba(255,255,255,.4)',
    gradientHero: 'radial-gradient(…)', // sampled in M2
  },
  font: {
    sans: { family: 'Figtree', source: 'google', weights: [500, 700, 800, 900] },
    display: { family: 'Figtree', weight: 900, transform: 'uppercase' },
  },
  type: {
    // fluid: clamp(min@390, preferred vw, max@1440)
    displayXl: { size: [64, 160], lineHeight: 0.8, tracking: '-0.04em', weight: 900 },
    displayL: { size: [44, 104], lineHeight: 0.9, tracking: '-0.04em', weight: 900 },
    displayM: { size: [32, 58], lineHeight: 1.0, tracking: '-0.02em', weight: 900 },
    titleL: { size: [30, 50], lineHeight: 1.0, tracking: '-0.02em', weight: 500 },
    titleM: { size: [26, 38], lineHeight: 1.1, tracking: '-0.02em', weight: 500 },
    titleS: { size: [22, 28], lineHeight: 1.1, tracking: '-0.01em', weight: 500 },
    bodyL: { size: [16, 17], lineHeight: 1.5 },
    body: { size: 15, lineHeight: 1.5 },
    bodyS: { size: 14, lineHeight: 1.5 },
    label: { size: 14, lineHeight: 0.9, tracking: '0.04em', weight: 800, transform: 'uppercase' },
    eyebrow: { size: 12, lineHeight: 0.9, tracking: '0.04em', weight: 800, transform: 'uppercase' },
    watermark: { size: [160, 600], lineHeight: 0.8, tracking: '-0.05em', weight: 900 },
  },
  space: { unit: 4, scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 100, 120, 160, 200] },
  section: { paddingY: [80, 200] },
  container: { max: 1200, wide: 1440, gutter: [20, 40] },
  radius: { none: 0, sm: 8, md: 10, lg: 20, avatar: 200, pill: 999 },
  breakpoint: { sm: 390, md: 810, lg: 1200, xl: 1600 },
  shadow: { card: '0 30px 60px -20px rgba(0,37,69,.25)', none: 'none' },
  border: { hairline: '1px', rule: '2px' },
  motion: {
    duration: { fast: 0.2, base: 0.4, slow: 0.8, page: 1.0 },
    ease: {
      out: 'cubic-bezier(.22,1,.36,1)',
      inOut: 'cubic-bezier(.65,0,.35,1)',
      spring: { stiffness: 300, damping: 30 },
    },
    stagger: { letters: 0.02, words: 0.04, items: 0.08 },
    lenis: { lerp: 0.1, wheelMultiplier: 1 },
  },
} as const
```

- GSAP and Motion read `motion.*` through a helper. Animation timing is themeable too.
- **Themes:** the structure supports named token sets (`themes: { default, dark, … }`) and section-level `data-theme="dark|gradient|light"`. Those scopes override a few variables (text and surface), which is also how the header knows which colors to use.
- **Fonts from the CMS:** the admin offers a curated list of Google fonts, loaded at build time with `next/font`, plus custom uploads (woff2 into Media, emitted as `@font-face`). Any font in the list can be switched instantly. Adding a brand-new Google font needs a rebuild; that's a `next/font` constraint.

---

## 6. CMS architecture and database schema

### 6.1 Roles

| Role     | Can do                                                                      |
| -------- | --------------------------------------------------------------------------- |
| `admin`  | Everything: users, design tokens, settings, publish                         |
| `editor` | Edit and publish content and media; cannot change tokens, settings or users |
| (public) | Read published content only                                                 |

Auth uses Payload email + password with HTTP-only cookies, a login rate limit, a password policy, and optional 2FA later. Drafts and preview need an authenticated session.

### 6.2 Collections

| Collection          | Key fields                                                                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **users**           | email, name, role (`admin`/`editor`), auth fields                                                                                                    |
| **media**           | file, alt (required), caption, focalPoint, sizes (thumb/card/hero/og)                                                                                |
| **pages**           | title, slug (unique), `layout: Block[]`, seo {title, description, ogImage, noindex}, status (draft/published), versions                              |
| **stories**         | slug, name, role, tags[], summary, portrait (media), quote, sections: [{heading, richText}], outcome richText, seo, order                            |
| **insights**        | slug, title, excerpt, publishedAt, readTime (auto-computed), coverImage, body (Lexical rich text), category, seo                                     |
| **services**        | title (2-line), durationLabel ("90 Minutes"), shortDescription, longDescription (rich), bullets[], priceLabel ("From $250"), cta: link, image, order |
| **testimonials**    | quote, person (→ stories, optional), name, role, tags[], photo, layout (`imageLeft`/`imageRight`)                                                    |
| **faqs**            | question, answer (rich), order, group                                                                                                                |
| **legalPages**      | title, slug, intro, lastUpdated, body (rich)                                                                                                         |
| **formSubmissions** | name, email, message, interests[], newsletterOptIn, source page, createdAt, status (new/replied/archived)                                            |
| **subscribers**     | email, source, confirmedAt, unsubscribedAt                                                                                                           |

### 6.3 Globals

- **siteSettings:** site name, tagline ("Career Coaching & Mentoring"), logo, favicon, contact email, socials[], default SEO/OG, review widget {count "+93", rating 4.9, avatars[], link}, analytics ID, page-transition toggle.
- **navigation:** header links[] (label, link, order, visible), CTA button, mobile menu extras.
- **footer:** newsletter copy, sitemap columns[], legal links[], credit line, wordmark text.
- **designTokens:** the token shape from §5 (colors use color pickers, sizes use number inputs with min/max).

### 6.4 Section blocks (the `pages.layout` field)

Every block shares these fields: `hidden: boolean`, `anchorId`, `theme: light | dark | gradient | fog`, `paddingTop/Bottom: default | none | sm | lg`.

`heroPuzzle`, `pageHero` (eyebrow, heading with highlight, text, watermark, optional embedded form), `stackedCards`, `numberedFeatures`, `outcomes`, `cta`, `testimonial` (→ testimonials), `servicesCards` (→ services), `servicesDetail` (→ services), `fitLevels`, `process`, `aboutSplit`, `manifesto`, `approach`, `stats`, `reviews`, `insightsTeaser` (auto latest N or manual picks), `storiesList`, `contactForm`, `faq` (→ faqs), `newsletter`, `richText`, `notFound`.

**Rich headings:** the coral highlight and coral-word patterns are stored as a `richHeading` field, a small Lexical config that only allows two marks, `accent` (coral text) and `highlight` (coral block). Editors select words and apply a mark, so headings are never split across fields.

**Links:** a reusable `link` field: `type: internal (→ pages/stories/insights) | external | email | anchor`, label, newTab, style (`primary`/`light`/`dark`).

**Reordering and visibility:** Payload's blocks field supports drag-to-reorder and collapse natively; `hidden` toggles visibility without deleting anything.

### 6.5 Admin dashboard

- **Dashboard** (custom view): counts (pages, stories, insights), latest 5 form submissions, unread inquiries, recent edits, quick links.
- **Pages / Stories / Insights / Services / FAQs / Legal:** list and edit views with live preview side by side.
- **Media library:** Payload upload collection with drag-drop, alt-text enforcement and focal point.
- **Design settings** (custom view on the `designTokens` global): grouped panels (Colors, Typography, Spacing, Radius, Motion). A **live token preview** applies edits as CSS variables to a preview iframe of any page plus a component sheet. Changes are saved as a draft and go live when published, with a "Reset to defaults" button per group.
- **Settings:** siteSettings, navigation and footer globals.
- **Inbox:** formSubmissions with status filter and CSV export.
- Admin branding: Quadro logo and accent color in the admin theme.

### 6.6 Database (Neon, through the Payload Postgres/Drizzle adapter)

Payload generates and migrates the tables from the TS config. The main tables are `users`, `media`, `pages`, `pages_blocks_*` (one table per block type, with `_order`, `_parent_id`, `_path`), `pages_rels`, `_pages_v` (versions), `stories`, `insights`, `services`, `testimonials`, `faqs`, `legal_pages`, `form_submissions`, `subscribers`, `site_settings`, `navigation`, `footer`, `design_tokens`, plus `payload_preferences` and `payload_migrations`. Migrations are committed (`payload migrate:create`) and run on deploy.

**Neon setup:**

- **Branches:** `main` (production), `preview` (Netlify deploy previews, branched from `main` per pull request through Netlify DB / the Neon integration), and one `dev` branch per developer, branched from `main` so local work runs on real seeded data.
- **Connections:** the app uses the pooled endpoint (`-pooler` host, PgBouncer) so serverless functions don't run out of connections. Migrations and the seed script use the direct endpoint (`DATABASE_URL_UNPOOLED`).
- **Backups:** Neon's point-in-time restore (the history window depends on the plan), plus a branch snapshot before each production migration.
- **Cold starts:** scale-to-zero adds about 0.5 s to the first admin request after idle. Visitors are unaffected because public pages are static/ISR. Autosuspend can be turned off on `main` if that delay bothers you.

### 6.7 Forms

The contact form uses RHF + Zod on the client, then a server action. The action re-validates with the same schema, checks a honeypot and a rate limit (IP + email, using Upstash or a DB counter), writes to `formSubmissions`, sends a notification email to the address in `siteSettings`, and returns success or field errors. The newsletter form goes to `subscribers` with double opt-in, and an optional sync to an ESP (Mailchimp/ConvertKit/Resend Audiences) can be added later. "BOOK NOW" goes to a CMS link per service (the reference links to an external checkout).

---

## 7. Animation strategy

- **One GSAP setup** (`animations/gsap.ts`): register ScrollTrigger, SplitText, Draggable and Inertia once, with defaults from tokens. **Lenis** runs on `gsap.ticker`, and `lenis.on('scroll', ScrollTrigger.update)`.
- **Primitives** cover about 90% of the effects: `<RevealText as="h2" split="lines|chars">`, `<WordFill>`, `<Highlight>`, `<Reveal>` (fade/rise), `<ImageReveal>`, `<Parallax speed>`, `<Pin>`, `<Marquee velocity>`, `<CountUp>`. Sections compose these and never write raw GSAP.
- **Bespoke timelines** only where needed: page transition, hero puzzle, stacked cards, numbered features.
- **Lifecycle:** every effect uses `useGSAP()` (scoped context with auto cleanup). After each route change: `ScrollTrigger.refresh()` and a Lenis reset, and wait for `document.fonts.ready` before splitting text.
- **Motion** (`motion/react`) handles only UI state: menu overlay, accordion, form feedback, toasts.
- **Performance:** animate only `transform`, `opacity` and `clip-path`. Use `will-change` sparingly. Pins are disabled under 810 px where the reference simplifies. Watermarks are text, not images. Target 60 fps on a mid-range laptop and the Lighthouse budgets in M9.
- **Accessibility:** a `useReducedMotion` gate everywhere (see §1.4). Split text keeps the original string in `aria-label`. Puzzle tiles are real buttons with arrow-key movement and a "Solve" shortcut. Focus rings are never removed.

---

## 8. Milestones

Effort estimates assume one developer. ✅ marks a gate where you review before we continue.

### M0. Project setup and reference capture (≈2 days)

- **Objectives:** repo and tooling; a reliable reference baseline.
- **Deliverables:** Next.js 16 + TS + Tailwind v4 + Payload 3 + Neon skeleton (project with `main`, `preview` and `dev` branches; the app connects through the pooled URL, migrations through the direct one); ESLint/Prettier/Husky; `scripts/crawl-reference.ts` (all routes → text, asset URLs, downloaded originals); Playwright screenshots of every page at 390/810/1200/1440/1600 plus scroll videos in `reference/`.
- **Depends on:** your answer on licensing (§0).
- **Acceptance:** `pnpm dev` serves `/` and `/admin`; the skeleton deploys to a Netlify deploy preview with a working `/admin` login against its own Neon branch; asset inventory JSON lists every image/font; reference screenshots committed.

### M1. Design system and global components (≈4 days)

- **Objectives:** tokens wired end to end; UI kit.
- **Deliverables:** `design-tokens.ts`, `tokens-to-css.ts`, Tailwind `@theme`, typography utilities, `/dev/styleguide` route; Button, Pill, Tag, Input, Checkbox, Accordion, Container, Highlight, Watermark, GridLines; Header (desktop + menu overlay), Footer.
- **Depends on:** M0.
- **Acceptance:** changing one token in the file updates the styleguide everywhere; no hex literals in components (lint passes); header and footer within about 2 px of the reference at 1440 and 390. ✅

### M2. Public website, static build (≈8 days)

- **Objectives:** every page and section built pixel-close, reading content from local typed seed objects (the same shape as the CMS, so integration later is a swap).
- **Deliverables:** all section components (§6.4), all routes in §1.1, responsive at 4 breakpoints, SEO metadata, sitemap, robots, OG images, 404.
- **Depends on:** M1.
- **Acceptance:** Playwright visual diff of the static state at most about 3% pixel difference per page and breakpoint (text antialiasing aside); Lighthouse a11y ≥ 95. ✅

### M3. Animation and interaction (≈7 days)

- **Objectives:** match the reference's motion.
- **Deliverables:** Lenis + GSAP foundation, all primitives, A1–A17, reduced-motion fallbacks.
- **Depends on:** M2.
- **Acceptance:** side-by-side video review against the reference recordings for each effect; no layout shift from animations (CLS < 0.05); 60 fps scroll in the Chrome performance panel on the home page; reduced-motion mode is fully usable. ✅

### M4. CMS backend and database (≈5 days)

- **Objectives:** schemas, access control, hooks.
- **Deliverables:** all collections, globals and blocks (§6); roles; revalidation hooks; email adapter; Cloudinary storage adapter (signed direct uploads, delete sync, `public_id` and focal point stored on the media doc) and image loader; migrations; `scripts/seed.ts` loading all reference content and media.
- **Depends on:** M2 (component props define block schemas).
- **Acceptance:** `pnpm seed` on an empty DB gives a CMS whose content matches the site exactly; editor role cannot reach tokens or users (tested); generated types compile.

### M5. Admin dashboard (≈5 days)

- **Objectives:** a pleasant editing experience.
- **Deliverables:** custom Dashboard view, Design Settings view with live token preview, live preview for pages/stories/insights, admin branding, submissions inbox and CSV export.
- **Depends on:** M4.
- **Acceptance:** a non-developer can, without help: edit a heading with a highlight, swap an image, reorder or hide a section, add an insight, change the accent color and preview it, then publish. ✅

### M6. Frontend and CMS integration (≈4 days)

- **Objectives:** the site reads only from the CMS.
- **Deliverables:** `lib/data` fetchers with cache tags, `RenderBlocks`, dynamic routes from collections, Draft Mode, on-demand revalidation, forms wired to server actions plus email.
- **Depends on:** M3, M5.
- **Acceptance:** no content strings left in components (grep check); publishing shows on the live site in under 10 s; a draft is visible only in preview; the contact form saves and emails, and rejects invalid input on client and server.

### M7. Responsive optimisation (≈3 days)

- **Objectives:** a polished experience on every breakpoint, plus touch.
- **Deliverables:** tuned mobile and tablet layouts; simplified pinned scenes on small screens; touch-drag puzzle; Safari/iOS fixes.
- **Depends on:** M6.
- **Acceptance:** visual diff passes at 390/810/1200/1440/1600; tested on iOS Safari, Android Chrome, desktop Chrome, Firefox and Safari.

### M8. Testing, performance and launch polish (≈4 days)

- **Deliverables:** e2e suite (navigation, forms, admin CRUD, auth guards), visual regression in CI, axe checks, Lighthouse CI, security review (headers/CSP, rate limits, admin hardening), deploy pipeline (Netlify + Neon + Cloudinary: `netlify.toml`, migrations run in the build command against the direct Neon URL, environment variables split by deploy context: production, deploy-preview, branch-deploy), README and a short admin guide.
- **Acceptance:** Lighthouse mobile Performance ≥ 85 and desktop ≥ 95; Accessibility, Best Practices and SEO ≥ 95; LCP < 2.5 s on 4G; zero critical axe issues; CI green. ✅ Launch.

**Total: about 42 working days (8–9 weeks).** M4 and M5 can overlap with M3 if there are two people.

---

## 9. Technical risks

| Risk                                                                                                                         | Impact                             | Mitigation                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content/asset licensing (§0)                                                                                                 | Legal                              | Confirm the license, or use placeholders                                                                                                                                                                                                                                                                                                                                            |
| Framer animations are hand-tuned and timings aren't exposed                                                                  | Fidelity                           | Frame-by-frame recordings; per-effect review gate in M3                                                                                                                                                                                                                                                                                                                             |
| Pinned scroll scenes plus Lenis plus App Router transitions (stale ScrollTriggers, wrong heights after fonts or images load) | Bugs                               | Central refresh after route change, `fonts.ready` and image load; `useGSAP` cleanup; e2e scroll tests                                                                                                                                                                                                                                                                               |
| Page transitions in the App Router (no built-in exit hook)                                                                   | Complexity                         | Link interception plus cover-then-`router.push`; the View Transitions API as a progressive option                                                                                                                                                                                                                                                                                   |
| Hero puzzle on touch, plus accessibility                                                                                     | UX                                 | Pointer Events, keyboard controls, a reduced-motion static image                                                                                                                                                                                                                                                                                                                    |
| Huge type (up to 600 px) causing overflow or CLS                                                                             | Layout                             | `clamp()` scales, `overflow: clip` wrappers, font preload with `size-adjust` fallbacks                                                                                                                                                                                                                                                                                              |
| CMS-chosen fonts need a build for new Google fonts                                                                           | Flexibility                        | Curated preloaded list plus custom woff2 uploads                                                                                                                                                                                                                                                                                                                                    |
| Live token preview fidelity                                                                                                  | UX                                 | Preview iframe reads tokens from `postMessage` and applies the same `tokens-to-css` function                                                                                                                                                                                                                                                                                        |
| Payload 3 / Next 16 version churn                                                                                            | Maintenance                        | Pin versions; Renovate with tests                                                                                                                                                                                                                                                                                                                                                   |
| Serverless cold starts for the admin/DB                                                                                      | Perf                               | Neon pooling; public pages are static/ISR, so visitors don't hit the DB                                                                                                                                                                                                                                                                                                             |
| Payload on Netlify Functions: bundle size and the default 10 s (max 26 s) synchronous timeout                                | Admin uploads, bulk edits, seeding | Upload media straight to Cloudinary with signed uploads (no function proxy); run migrations and seeding in the build or from a local machine, never in a request; keep Payload's server bundle lean; deploy the admin to Netlify in M0 to prove it works early. Fallback: host the Payload admin/API as a long-running Node service on Render or Fly, with Netlify serving the site |
| Netlify's Next.js runtime lagging new Next.js releases                                                                       | Upgrades                           | Pin Next.js to a version the Netlify runtime supports; test upgrades on a deploy preview first                                                                                                                                                                                                                                                                                      |
| Payload has no official Cloudinary adapter                                                                                   | Media                              | Write a small adapter (about 100 lines) on Payload's official `plugin-cloud-storage` interface rather than depending on an unmaintained community plugin; cover upload, replace and delete with tests in M4                                                                                                                                                                         |
| Cloudinary free-tier credits (storage + transformations + bandwidth)                                                         | Cost                               | Limit generated sizes to a fixed set of widths; Netlify CDN caches pages; watch usage in the Cloudinary dashboard                                                                                                                                                                                                                                                                   |

## 10. Open questions for you

1. **Licensing:** do you own the Quadro template license, and does it allow this use? Should we keep the reference images and text or use placeholders? (§0)
2. **Hosting:** Netlify + Neon is decided. Do you already have Netlify and Neon accounts or projects we should use? Do you have a Cloudinary account (cloud name) to use? Which Netlify plan? The free plan's function timeout and build minutes are tight for the admin and seeding.
3. **CMS:** do you approve Payload 3 (embedded) over a fully custom CMS?
4. **Users:** just you, or several editors (affects roles and invites)?
5. **Forms:** which inbox gets inquiries? Which email provider (Resend OK)? Should the newsletter connect to an ESP?
6. **"BOOK NOW" / payments:** keep external checkout links, or integrate Stripe later?
7. **Languages:** English only, or should we plan i18n now? (Cheaper to decide now.)
8. **Analytics and cookies:** which analytics tool? Do you need a cookie-consent banner (EU visitors)?
9. **Domain** and launch timeline?
10. **Fidelity bar:** is a pixel-diff ≤ 3% at 5 breakpoints plus a side-by-side motion review the right acceptance standard?

---

_Next step after your approval: M0 (setup and reference capture)._
