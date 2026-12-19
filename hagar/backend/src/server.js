import 'dotenv/config'
import { createServer } from 'node:http'
import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import app from './app.js'
import { chatService } from './services/chat.service.js'

const port = Number(process.env.PORT) || 5002
const server = createServer(app)
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5175', credentials: true },
})
app.set('io', io)

function parseCookieToken(cookieHeader = '') {
  const match = cookieHeader.match(/(?:^|;\s*)token=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

io.use((socket, next) => {
  const bearer = socket.handshake.auth?.token || socket.handshake.headers.authorization?.replace(/^Bearer\s+/i, '')
  const token = bearer || parseCookieToken(socket.handshake.headers.cookie)
  if (!token) return next(new Error('Authentication required.'))

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    if (!payload?.id || payload.purpose === '2fa_challenge') {
      return next(new Error('Invalid session token.'))
    }
    socket.user = { id: payload.id }
    next()
  } catch {
    next(new Error('Session expired.'))
  }
})

io.on('connection', (socket) => {
  socket.on('chat:join', async (roomId, acknowledge) => {
    try {
      await chatService.assertMember(socket.user.id, roomId)
      socket.join(`room:${roomId}`)
      acknowledge?.({ success: true })
    } catch (err) {
      acknowledge?.({ success: false, message: err.message || 'Unable to join room.' })
    }
  })

  socket.on('chat:send', async ({ roomId, body }, acknowledge) => {
    try {
      const message = await chatService.sendMessage(socket.user.id, roomId, body)
      io.to(`room:${roomId}`).emit('chat:message', message)
      acknowledge?.({ success: true, message })
    } catch (err) {
      acknowledge?.({ success: false, message: err.message || 'Unable to send message.' })
    }
  })
})

async function start() {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI)
  }
  server.listen(port, () => console.log(`Hagar API listening on http://localhost:${port}`))
}

start()