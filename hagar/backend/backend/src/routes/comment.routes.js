import { Router } from 'express'
import { createComment, deleteComment, listComments, updateComment } from '../controllers/comment.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.get('/posts/:postId/comments', listComments)
router.post('/posts/:postId/comments', requireAuth, createComment)
router.patch('/comments/:commentId', requireAuth, updateComment)
router.delete('/comments/:commentId', requireAuth, deleteComment)
export default router
