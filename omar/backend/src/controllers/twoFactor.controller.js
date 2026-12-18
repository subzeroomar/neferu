import jwt from 'jsonwebtoken'
import config from '../config/config.js'
import User from '../models/User.js'
import ApiError from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { authService, cookieOptions, signSessionToken } from '../services/auth.service.js'
import {
  clearChallengeRecord,
  createChallengeRecord,
  generateSixDigitCode,
  sendTwoFactorEmail,
  twoFactorService,
  verifyChallengeRecord,
} from '../services/twoFactor.service.js'

export const beginSetup = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id)
  if (!user) throw new ApiError(404, 'User not found.')

  const code = generateSixDigitCode()
  user.twoFactorPending = createChallengeRecord(code)
  await user.save()

  await sendTwoFactorEmail({ to: user.email, code, purpose: 'setup' })
  res.json({ success: true, message: 'Setup verification code sent to your email.' })
})

export const confirmSetup = asyncHandler(async (req, res) => {
  const { code } = req.body || {}
  const user = await User.findById(req.user.id)
  if (!user) throw new ApiError(404, 'User not found.')

  const check = verifyChallengeRecord(user.twoFactorPending, code)
  await user.save() // persist attempt / lockout updates
  if (!check.ok) throw new ApiError(400, check.reason)

  user.twoFactorEnabled = true
  user.twoFactorPending = clearChallengeRecord()
  await user.save()

  res.json({ success: true, twoFactorEnabled: true, message: 'Two-factor authentication enabled.' })
})

export const disableTwoFactor = asyncHandler(async (req, res) => {
  const { password } = req.body || {}
  if (!password) throw new ApiError(400, 'Current password is required.')

  const user = await User.findById(req.user.id).select('+passwordHash')
  if (!user) throw new ApiError(404, 'User not found.')

  const bcrypt = await import('bcryptjs')
  const valid = await bcrypt.default.compare(password, user.passwordHash)
  if (!valid) throw new ApiError(401, 'Invalid password.')

  user.twoFactorEnabled = false
  user.twoFactorPending = clearChallengeRecord()
  user.twoFactorLoginChallenge = clearChallengeRecord()
  await user.save()

  res.json({ success: true, twoFactorEnabled: false, message: 'Two-factor authentication disabled.' })
})

export const verifyLoginCode = asyncHandler(async (req, res) => {
  const { challengeToken, code } = req.body || {}
  if (!challengeToken || !code) {
    throw new ApiError(400, 'Challenge token and verification code are required.')
  }

  let payload
  try {
    payload = jwt.verify(challengeToken, config.jwtSecret)
  } catch {
    throw new ApiError(401, 'Verification challenge expired. Please sign in again.')
  }
  if (payload?.purpose !== '2fa_challenge' || !payload?.id) {
    throw new ApiError(401, 'Invalid verification challenge.')
  }

  const user = await User.findById(payload.id)
  if (!user) throw new ApiError(404, 'User not found.')

  const check = verifyChallengeRecord(user.twoFactorLoginChallenge, code)
  if (!check.ok) {
    await user.save()
    throw new ApiError(400, check.reason)
  }

  user.twoFactorLoginChallenge = clearChallengeRecord()
  await user.save()

  const token = signSessionToken(user._id)
  res.cookie(authService.COOKIE_NAME, token, cookieOptions())
  res.json({
    success: true,
    user: { id: user._id, name: user.name, email: user.email, twoFactorEnabled: user.twoFactorEnabled },
  })
})

export const twoFactorController = {
  beginSetup,
  confirmSetup,
  disableTwoFactor,
  verifyLoginCode,
  ...twoFactorService,
}