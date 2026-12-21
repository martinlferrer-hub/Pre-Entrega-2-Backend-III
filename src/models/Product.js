import mongoose from 'mongoose'
import { PRODUCT_STATUS } from '../constants/index.js'

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, validate: Number.isInteger },
  status: { type: String, enum: Object.values(PRODUCT_STATUS), required: true }
}, { timestamps: true, versionKey: false })

export default mongoose.model('Product', productSchema)
