import { Hono } from "hono"
import { postController } from "../controllers/controller"

//Router
export const router = new Hono()


router.post("/", postController)