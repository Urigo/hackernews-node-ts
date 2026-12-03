// 1
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from './generated/prisma/client'

// 2
const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' })
const prisma = new PrismaClient({ adapter })

// 3
async function main() {
  const allLinks = await prisma.link.findMany()
  console.log(allLinks)
}

// 4
main()
  // 5
  .finally(async () => {
    await prisma.$disconnect()
  })
