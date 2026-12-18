import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import config from '../config/config.js'
import User from '../models/User.js'
import ApiError from '../utils/ApiError.js'
import { twoFactorService } from './twoFactor.service.js'

const COOKIE_NAME = 'token'

export function signSessionToken(userId) {
  return jwt.sign({ id: String(userId) }, config.jwtSecret, { expiresIn: '7d' })
}

export function signTwoFactorChallengeToken(userId) {
  return jwt.sign({ id: String(userId), purpose: '2fa_challenge' }, config.jwtSecret, {
    expiresIn: '10m',
  })
}

export function cookieOptions() {
  const isProd = config.nodeEnv === 'production'
  return {
    httpOnly: true,
    sameSite: isProd ? 'none' : 'lax',
    secure: isProd,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  }
}

export const authService = {
  COOKIE_NAME,

  async register({ name, email, password }) {
    const normalizedEmail = String(email || '').toLowerCase().trim()
    const existing = await User.findOne({ email: normalizedEmail })
    if (existing) throw new ApiError(409, 'An account with that email already exists.')

    const passwordHash = await bcrypt.hash(password, 12)
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
    })

    return {
      requiresTwoFactor: false,
      user: { id: user._id, name: user.name, email: user.email, twoFactorEnabled: user.twoFactorEnabled },
      token: signSessionToken(user._id),
    }
  },

  async login({ email, password }) {
    const normalizedEmail = String(email || '').toLowerCase().trim()
    const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash')
    if (!user) throw new ApiError(401, 'Invalid email or password.')

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) throw new ApiError(401, 'Invalid email or password.')

    if (user.twoFactorEnabled) {
      const code = twoFactorService.generateSixDigitCode()
      user.twoFactorLoginChallenge = twoFactorService.createChallengeRecord(code)
      await user.save()
      await twoFactorService.sendTwoFactorEmail({ to: user.email, code, purpose: 'login' })

      return {
        requiresTwoFactor: true,
        challengeToken: signTwoFactorChallengeToken(user._id),
        message: 'Verification code sent to your email.',
      }
    }

    return {
      requiresTwoFactor: false,
      user: { id: user._id, name: user.name, email: user.email, twoFactorEnabled: user.twoFactorEnabled },
      token: signSessionToken(user._id),
    }
  },
}