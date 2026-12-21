export default function errorMiddleware(error, req, res, next) {
  const status = error.statusCode || 500
  res.status(status).json({ error: error.message || 'Error interno del servidor.' })
}
