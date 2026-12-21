import mongoose from 'mongoose'
import { DELIVERY_STATUS, PRIORITY } from '../constants/index.js'

const deliverySchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, unique: true },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  status: { type: String, enum: Object.values(DELIVERY_STATUS), default: DELIVERY_STATUS.PENDING },
  priority: { type: String, enum: Object.values(PRIORITY), default: PRIORITY.NORMAL }
}, { timestamps: true, versionKey: false })

export default mongoose.model('Delivery', deliverySchema)
