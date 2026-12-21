import mongoose from 'mongoose'
import { ORDER_STATUS, PRIORITY } from '../constants/index.js'

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ name: { type: String, required: true }, quantity: { type: Number, required: true, min: 1 }, price: { type: Number, required: true, min: 0 } }],
  deliveryAddress: { type: String, required: true },
  total: { type: Number, required: true, min: 0 },
  status: { type: String, enum: Object.values(ORDER_STATUS), default: ORDER_STATUS.CREATED },
  priority: { type: String, enum: Object.values(PRIORITY), default: PRIORITY.NORMAL }
}, { timestamps: true, versionKey: false })

export default mongoose.model('Order', orderSchema)
