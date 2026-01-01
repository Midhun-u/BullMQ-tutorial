import { Context } from "hono";

//Function for sending response when route is not found
export const notFound = async (context: Context) => {

    context.status(404)
    return context.json({success: false, error: "Route is not found"})

}