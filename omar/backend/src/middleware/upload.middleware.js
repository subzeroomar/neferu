import ApiError from '../utils/ApiError.js'

// Lightweight JSON/base64 guard until multer is added to package.json
export function validateAvatarPayload(req, _res, next) {
  const { avatarUrl } = req.body || {}
  if (!avatarUrl) return next()
  if (typeof avatarUrl !== 'string' || avatarUrl.length > 2_000_000) {
    return next(new ApiError(400, 'Invalid avatar payload.'))
  }
  next()
}