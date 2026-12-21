import User from '../models/User.js'
import Order from '../models/Order.js'
import Delivery from '../models/Delivery.js'

class MocksRepository {
  async insertUsers(data) { return User.insertMany(data, { ordered: true }) }
  async insertOrders(data) { return Order.insertMany(data, { ordered: true }) }
  async insertDeliveries(data) { return Delivery.insertMany(data, { ordered: true }) }
  async clearMockData() {
    await Delivery.deleteMany({})
    await Order.deleteMany({})
    await User.deleteMany({ email: /@shipnow-test\.com$/ })
  }
}
export default new MocksRepository()
