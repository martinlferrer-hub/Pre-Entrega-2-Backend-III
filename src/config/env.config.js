import dotenv from 'dotenv'
dotenv.config()

const required = ['PORT', 'MONGODB_URI', 'NODE_ENV']
const missing = required.filter((key) => !process.env[key]?.trim())
if (missing.length) {
  console.error(`[CONFIG ERROR] Faltan variables obligatorias: ${missing.join(', ')}`)
  process.exit(1)
}

const port = Number(process.env.PORT)
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('[CONFIG ERROR] PORT debe ser un entero entre 1 y 65535.')
  process.exit(1)
}
if (!['development', 'production', 'test'].includes(process.env.NODE_ENV)) {
  console.error('[CONFIG ERROR] NODE_ENV debe ser development, production o test.')
  process.exit(1)
}

export default Object.freeze({
  PORT: port,
  MONGODB_URI: process.env.MONGODB_URI,
  NODE_ENV: process.env.NODE_ENV
})
