import { Router } from 'express'
import { chatPending } from '../controllers/chat.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.get('/rooms', requireAuth, chatPending)
router.post('/rooms', requireAuth, chatPending)
router.get('/rooms/:roomId/messages', requireAuth, chatPending)
router.post('/rooms/:roomId/messages', requireAuth, chatPending)
export default router
