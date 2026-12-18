import 'dotenv/config'
import { createServer } from 'node:http'
import { Server } from 'socket.io'
import app from './app.js'

const port = Number(process.env.PORT) || 5002
const server = createServer(app)
const io = new Server(server, { cors: { origin: process.env.CLIENT_URL || 'http://localhost:5175', credentials: true } })
io.on('connection', socket => {
  // TODO(Hagar): Authenticate and authorize room membership before joining.
  socket.on('chat:join', (_roomId, acknowledge) => acknowledge?.({ success: false, message: 'Chat is not implemented yet.' }))
})
server.listen(port, () => console.log(`Hagar API listening on http://localhost:${port}`))
