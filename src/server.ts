import { Hono } from 'hono'
import {logger} from 'hono/logger'
import { notFound } from './utils/notFound'
import { errorResponse } from './utils/errorResponse'
import { router } from './routes/route'

//App instance
const app = new Hono({strict: false})
const port = Number(Bun.env.PORT) || 5000


//Middlewares
app.use(logger())


//Routes
app.notFound(notFound)
app.onError(errorResponse)
app.route("/api", router)


export {
  app,
  port
}