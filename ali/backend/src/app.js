import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import posts from './routes/post.routes.js'
import votes from './routes/vote.routes.js'
import ai from './routes/ai.routes.js'
import errorMiddleware from './middleware/error.middleware.js'

const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5174', credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.get('/api/health', (_req, res) => res.json({ success: true, message: 'Ali API is running' }))
app.use('/api/posts', posts)
app.use('/api/votes', votes)
app.use('/api', ai)
app.use((req, res) => res.status(404).json({ success: false, message: 'API route not found.' }))
app.use(errorMiddleware)
export default app
