import { YogaInitialContext } from 'graphql-yoga'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { authenticateUser } from './auth'
import { PrismaClient, User } from './generated/prisma/client'
import { pubSub } from './pubsub'

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' })
const prisma = new PrismaClient({ adapter })

export type GraphQLContext = {
  prisma: PrismaClient
  currentUser: null | User
  pubSub: typeof pubSub
}

export async function createContext(initialContext: YogaInitialContext): Promise<GraphQLContext> {
  return {
    prisma,
    currentUser: await authenticateUser(prisma, initialContext.request),
    pubSub
  }
}
