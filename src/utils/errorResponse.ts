import { Context } from "hono";

//Function for sending error response
export const errorResponse = async (error: Error, context: Context) => {

    console.log(error)
    
    context.status(500)
    return context.json({success: false, error: "Server error"})

}