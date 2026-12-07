import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const migrating = process.env.PAYLOAD_MIGRATING === 'true'
const connectionString = migrating ? process.env.DATABASE_URL_UNPOOLED : process.env.DATABASE_URL
if (!connectionString) {
  throw new Error(
    `${migrating ? 'DATABASE_URL_UNPOOLED' : 'DATABASE_URL'} is not set. ` +
      'Copy your Neon connection string into .env (see .env.example).',
  )
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      // The admin import map lives in src/app/(payload)/admin; component paths resolve from src/.
      baseDir: path.resolve(dirname, '..'),
    },
    meta: {
      titleSuffix: ' — Quadro CMS',
    },
  },
  collections: [Users, Media],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, '../payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      // Running app: Neon pooled endpoint (host contains "-pooler").
      // Migrations / seeding (PAYLOAD_MIGRATING=true): direct endpoint, since PgBouncer breaks session-level DDL.
      connectionString,
    },
    // Migrations are committed and run explicitly (build step / CLI), never by dev auto-push on shared branches.
    push: process.env.PAYLOAD_DB_PUSH === 'true',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [],
})
