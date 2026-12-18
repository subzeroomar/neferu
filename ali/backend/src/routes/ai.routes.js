import { Router } from 'express'
import { summarizePost } from '../controllers/aiSummary.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.post('/posts/:postId/summary', requireAuth, summarizePost)
export default router
