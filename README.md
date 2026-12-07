# Quadro

Next.js 16 website + Payload 3 CMS, rebuilt from the Quadro reference design.
Database: **Neon** · Media: **Cloudinary** · Hosting: **Netlify**. See [PROJECT_PLAN.md](PROJECT_PLAN.md).

## Requirements

- Node **≥ 24.22.3** (or ≥ 22.23.5). Payload 3.92+ requires it.
- pnpm 11
- A Neon project with a personal `dev` branch

## Setup

```powershell
pnpm install
Copy-Item .env.example .env   # then fill in DATABASE_URL (pooled), DATABASE_URL_UNPOOLED (direct), PAYLOAD_SECRET
pnpm dev
```

- Site: http://localhost:3000
- CMS: http://localhost:3000/admin (the first visit asks you to create the admin user)

`PAYLOAD_DB_PUSH=true` lets Payload sync the schema automatically while you develop. Use it only on your own Neon dev branch. Shared branches (`main`, `preview`) change only through committed migrations:

```powershell
pnpm migrate:create   # after changing collections/fields
pnpm ci:migrate       # what the Netlify build runs
```

## Scripts

| Script                               | What it does                                                                                                               |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev` / `build` / `start`       | Next.js                                                                                                                    |
| `pnpm lint` / `typecheck` / `format` | Code quality (also run on commit by Husky + lint-staged)                                                                   |
| `pnpm generate:types`                | Regenerate `src/payload-types.ts`                                                                                          |
| `pnpm reference:crawl`               | Crawl the reference site → `reference/inventory.json`, `reference/content/*.txt`, assets in `reference/assets/`            |
| `pnpm reference:shots`               | Viewport-by-viewport screenshots at 390/810/1200/1440/1600 → `reference/screenshots/`, scroll videos → `reference/videos/` |
| `pnpm test:int` / `test:e2e`         | Vitest / Playwright                                                                                                        |

## Layout

```
src/app/(site)       public website
src/app/(payload)    Payload admin + API (generated; don't edit by hand)
src/cms              Payload config, collections, globals, blocks, hooks
scripts/             reference crawl, seed
reference/           captured reference site (baseline for visual comparison)
tests/               e2e, int, reference capture
```

## Deploying (Netlify)

`netlify.toml` runs `pnpm ci:migrate && pnpm build`. Set these per deploy context in Netlify (production / deploy-preview / branch-deploy): `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `CLOUDINARY_*`. Deploy previews should point at their own Neon branch (Netlify DB / Neon integration).
