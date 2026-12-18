import jwt from 'jsonwebtoken'

export function requireAuth(req, res, next) {
  const token = req.cookies?.token || req.headers.authorization?.replace(/^Bearer\s+/i, '')
  try {
    const payload = token && jwt.verify(token, process.env.JWT_SECRET)
    if (!payload?.id || payload.purpose === '2fa_challenge') {
      return res.status(401).json({ success: false, message: 'Sign in to continue.' })
    }
    req.user = { id: payload.id }
    next()
  } catch {
    res.status(401).json({ success: false, message: 'Your session is invalid or expired.' })
  }
}