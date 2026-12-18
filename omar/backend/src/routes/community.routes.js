import { Router } from 'express'
import { createCommunity, joinCommunity, listCommunities } from '../controllers/community.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const router = Router()
router.get('/', listCommunities)
router.post('/', requireAuth, createCommunity)
router.post('/:communityId/join', requireAuth, joinCommunity)
export default router