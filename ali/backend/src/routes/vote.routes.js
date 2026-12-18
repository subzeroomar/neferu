import { Router } from 'express'
import { updateVote } from '../controllers/vote.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.post('/:postId', requireAuth, updateVote)
export default router
