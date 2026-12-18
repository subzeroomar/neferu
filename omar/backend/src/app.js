import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import config from './config/config.js'
import authRoutes from './routes/auth.routes.js'
import twoFactorRoutes from './routes/twoFactor.routes.js'
import communityRoutes from './routes/community.routes.js'
import userRoutes from './routes/user.routes.js'
import errorMiddleware from './middleware/error.middleware.js'

const app = express()
app.use(helmet())
app.use(cors({ origin: config.clientUrl, credentials: true }))
app.use(express.json({ limit: '2mb' }))
app.use(cookieParser())

app.get('/api/health', (_req, res) => res.json({ success: true, message: 'Omar API is running' }))
app.use('/api/auth', authRoutes)
app.use('/api/auth/2fa', twoFactorRoutes)
app.use('/api/communities', communityRoutes)
app.use('/api/users', userRoutes)

app.use((_req, res) => res.status(404).json({ success: false, message: 'API route not found.' }))
app.use(errorMiddleware)

export default app