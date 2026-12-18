import { Router } from 'express'
import { moderationPending } from '../controllers/moderation.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.delete('/posts/:postId', requireAuth, moderationPending)
router.delete('/comments/:commentId', requireAuth, moderationPending)
export default router
