import { asyncHandler } from '../utils/asyncHandler.js'
import { communityService } from '../services/community.service.js'

export const listCommunities = asyncHandler(async (_req, res) => {
  const communities = await communityService.list()
  res.json({ success: true, communities })
})

export const createCommunity = asyncHandler(async (req, res) => {
  const community = await communityService.create(req.user.id, req.body)
  res.status(201).json({ success: true, community })
})

export const joinCommunity = asyncHandler(async (req, res) => {
  const membership = await communityService.join(req.user.id, req.params.communityId)
  res.json({ success: true, membership })
})