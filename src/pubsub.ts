import { createPubSub } from 'graphql-yoga'
import { Link } from './generated/prisma/client'

export type PubSubChannels = {
  newLink: [{ newLink: Link }]
}

export const pubSub = createPubSub<PubSubChannels>()
