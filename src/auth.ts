import { JwtPayload, verify } from 'jsonwebtoken'
import { PrismaClient, User } from './generated/prisma/client'

export const APP_SECRET = 'this is my secret'

export async function authenticateUser(
  prisma: PrismaClient,
  request: Request
): Promise<User | null> {
  // 1
  const header = request.headers.get('authorization')
  if (header === null) {
    return null
  }
  const token = header.split(' ')[1]
  try {
    // 2
    const tokenPayload = verify(token, APP_SECRET) as JwtPayload
    // 3
    return await prisma.user.findUnique({ where: { id: tokenPayload.userId } })
  } catch {
    // 4
    return null
  }
}
