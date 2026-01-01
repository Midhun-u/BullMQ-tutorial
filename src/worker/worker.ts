import { Worker } from "bullmq"
import { redisConnection } from "../config/ioredis"
import { QUEUE_NAME } from "../queue/notification"

const worker = new Worker(QUEUE_NAME, async (job) => {

    console.log(`Job data: `, job.data)
    return {status: "Job processed successfully", data: job.data}

}, {connection: redisConnection})

worker.on("completed", (job) => {
    console.log(`Completed Job id: ${job.id}`)
})

worker.on("failed", (job)  => {
    console.log(`Failed job id: ${job?.id}`)
}) 