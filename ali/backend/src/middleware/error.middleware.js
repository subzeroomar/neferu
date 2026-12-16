export default function errorMiddleware(error, req, res, next) {
  if (res.headersSent) return next(error)
  const status = error.statusCode || 500
  res.status(status).json({ success: false, message: status === 500 ? 'An unexpected server error occurred.' : error.message })
}
