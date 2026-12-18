export default function errorMiddleware(error, _req, res, next) {
  if (res.headersSent) return next(error)

  const statusCode = error.statusCode || (error.name === 'ValidationError' ? 400 : 500)
  const message =
    statusCode === 500 && process.env.NODE_ENV === 'production'
      ? 'An unexpected server error occurred.'
      : error.message || 'Request failed.'

  res.status(statusCode).json({
    success: false,
    message,
    ...(error.details ? { details: error.details } : {}),
  })
}