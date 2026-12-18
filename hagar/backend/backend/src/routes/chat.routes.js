import { Router } from 'express'
import { createRoom, listMessages, listRooms, sendMessage } from '../controllers/chat.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.get('/rooms', requireAuth, listRooms)
router.post('/rooms', requireAuth, createRoom)
router.get('/rooms/:roomId/messages', requireAuth, listMessages)
router.post('/rooms/:roomId/messages', requireAuth, sendMessage)
export default router