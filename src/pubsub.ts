import { createPubSub } from 'graphql-yoga'

// 1
export type PubSubChannels = {}

// 2
export const pubSub = createPubSub<PubSubChannels>()
