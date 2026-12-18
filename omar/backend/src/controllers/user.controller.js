import { asyncHandler } from '../utils/asyncHandler.js'
import { userService } from '../services/user.service.js'

export const getMe = asyncHandler(async (req, res) => {
  const user = await userService.getMe(req.user.id)
  res.json({ success: true, user })
})

export const updateMe = asyncHandler(async (req, res) => {
  const user = await userService.updateMe(req.user.id, req.body)
  res.json({ success: true, user })
})