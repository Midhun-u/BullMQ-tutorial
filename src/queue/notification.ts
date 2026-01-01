import { Queue } from "bullmq";
import { redisConnection } from "../config/ioredis";

export const QUEUE_NAME = "notification-queue"
export const JOB_NAME = "user-notification"

//Queue for notification
export const notificationQueue = new Queue(QUEUE_NAME, {
    defaultJobOptions: {
        removeOnComplete: true,
        removeOnFail: true
    },
    connection: redisConnection
}) 