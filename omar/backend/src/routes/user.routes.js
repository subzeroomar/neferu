import { Router } from 'express'
import { getMe, updateMe } from '../controllers/user.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'
import { validateAvatarPayload } from '../middleware/upload.middleware.js'

const router = Router()
router.get('/me', requireAuth, getMe)
router.patch('/me', requireAuth, validateAvatarPayload, updateMe)
export default router