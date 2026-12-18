import jwt from 'jsonwebtoken'
import config from '../config/config.js'
import { extractToken } from './auth.middleware.js'

export function optionalAuth(req, _res, next) {
  const token = extractToken(req)
  if (!token) return next()

  try {
    const payload = jwt.verify(token, config.jwtSecret)
    if (payload?.id && payload.purpose !== '2fa_challenge') {
      req.user = { id: payload.id }
    }
  } catch {
    // Ignore invalid optional tokens
  }
  next()
}