import { asyncHandler } from '../utils/asyncHandler.js'
import { authService, cookieOptions } from '../services/auth.service.js'
import User from '../models/User.js'

export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body)
  res.cookie(authService.COOKIE_NAME, result.token, cookieOptions())
  res.status(201).json({ success: true, user: result.user })
})

export const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body)
  if (result.requiresTwoFactor) {
    return res.status(200).json({
      success: true,
      requiresTwoFactor: true,
      challengeToken: result.challengeToken,
      message: result.message,
    })
  }
  res.cookie(authService.COOKIE_NAME, result.token, cookieOptions())
  res.json({ success: true, requiresTwoFactor: false, user: result.user })
})

export const logout = asyncHandler(async (_req, res) => {
  res.clearCookie(authService.COOKIE_NAME, { path: '/' })
  res.json({ success: true, message: 'Signed out.' })
})

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('name email avatarUrl bio twoFactorEnabled').lean()
  res.json({ success: true, user })
})