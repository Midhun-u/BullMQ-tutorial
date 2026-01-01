import IORedis from 'ioredis'

const REDIS_CONNECTION_HOST = Bun.env.REDIS_HOST
const REDIS_CONNECTION_PORT = Number(Bun.env.REDIS_PORT)

export const redisConnection = new IORedis({
    host: REDIS_CONNECTION_HOST,
    port: REDIS_CONNECTION_PORT,
    maxRetriesPerRequest: null
})