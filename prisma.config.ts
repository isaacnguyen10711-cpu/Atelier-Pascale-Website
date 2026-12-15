import { config } from 'dotenv'
import { defineConfig } from 'prisma/config'

// prisma doesn't read .env.local by itself, so load it here
config({ path: '.env.local' })

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // migrations need the direct connection, not the pooled one
    // process.env instead of env() so generate still works in CI where this isn't set
    url: process.env.DATABASE_URL_UNPOOLED,
  },
})
