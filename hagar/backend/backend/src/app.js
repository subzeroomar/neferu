import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import comments from './routes/comment.routes.js'
import chat from './routes/chat.routes.js'
import moderation from './routes/moderation.routes.js'
import errorMiddleware from './middleware/error.middleware.js'

const app = express()
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5175', credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.get('/api/health', (_req, res) => res.json({ success: true, message: 'Hagar API is running' }))
app.use('/api', comments)
app.use('/api/chat', chat)
app.use('/api/moderation', moderation)
app.use((req, res) => res.status(404).json({ success: false, message: 'API route not found.' }))
app.use(errorMiddleware)
export default app
