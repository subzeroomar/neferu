import jwt from 'jsonwebtoken'
import config from '../config/config.js'
import ApiError from '../utils/ApiError.js'

export function extractToken(req) {
  if (req.cookies?.token) return req.cookies.token
  const auth = req.headers.authorization
  if (auth && /^Bearer\s+/i.test(auth)) return auth.replace(/^Bearer\s+/i, '').trim()
  return null
}

export function requireAuth(req, _res, next) {
  const token = extractToken(req)
  if (!token) return next(new ApiError(401, 'Sign in to continue.'))

  try {
    const payload = jwt.verify(token, config.jwtSecret)
    if (!payload?.id || payload.purpose === '2fa_challenge') {
      return next(new ApiError(401, 'Invalid session token.'))
    }
    req.user = { id: payload.id }
    next()
  } catch {
    next(new ApiError(401, 'Your session is invalid or expired.'))
  }
}