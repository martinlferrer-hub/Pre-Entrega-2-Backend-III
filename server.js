import app from './src/app.js'
import config from './src/config/env.config.js'
import mongoose from 'mongoose'

try {
  await mongoose.connect(config.MONGODB_URI)
  console.log('[DATABASE] MongoDB conectado correctamente.')
  app.listen(config.PORT, () => {
    console.log(`[SERVER] ShipNow escuchando en http://localhost:${config.PORT}`)
  })
} catch (error) {
  console.error('[STARTUP ERROR] No se pudo iniciar ShipNow:', error.message)
  process.exit(1)
}
