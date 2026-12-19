import { Router } from 'express'
import { deleteModeratedComment, deleteModeratedPost } from '../controllers/moderation.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.delete('/posts/:postId', requireAuth, deleteModeratedPost)
router.delete('/comments/:commentId', requireAuth, deleteModeratedComment)
export default router