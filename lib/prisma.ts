import { PrismaClient } from '@/app/generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

// the site uses the pooled connection
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })

// keep one client in dev, otherwise every hot reload opens new connections
const globalForPrisma = global as unknown as { prisma: PrismaClient }
const prisma = globalForPrisma.prisma || new PrismaClient({ adapter })
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma
