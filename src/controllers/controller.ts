import { Context } from "hono";
import { JOB_NAME, notificationQueue } from "../queue/notification";

export const postController = async (context: Context) => {

    try {
        
        const {userId, message, delaySeconds} = await context.req.json() as {userId: string, message: string, delaySeconds: number} || {}

        if(!userId || !message || !delaySeconds){
            context.status(400)
            return context.json({success: false, message: "Missing fields"})
        }

        await notificationQueue.add(JOB_NAME, {
            userId,
            message,
        }, {
            delay: delaySeconds
        })

        context.status(201)
        return context.json({success: true, message: "Notification added"})

    } catch (error) {
        console.error(error)   
    }

}