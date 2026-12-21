import express from 'express'
import mocksRouter from './routes/mocks.routes.js'
import errorMiddleware from './middlewares/error.middleware.js'

const app = express()
app.use(express.json())
app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'ShipNow API' }))
app.use('/api/mocks', mocksRouter)
app.use(errorMiddleware)
export default app
