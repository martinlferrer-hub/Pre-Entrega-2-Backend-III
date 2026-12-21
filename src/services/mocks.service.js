import { faker } from '@faker-js/faker'
import mongoose from 'mongoose'
import mocksRepository from '../repositories/mocks.repository.js'
import { USER_ROLES, ORDER_STATUS, DELIVERY_STATUS, PRIORITY } from '../constants/index.js'
import AppError from '../utils/app-error.js'

const pick = (values) => faker.helpers.arrayElement(values)
const qtyValue = (value) => {
  const qty = Number(value ?? 5)
  if (!Number.isInteger(qty) || qty < 1 || qty > 100) throw new AppError('qty debe ser un entero entre 1 y 100.', 400)
  return qty
}
const makeUser = (role, index) => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: `${faker.string.uuid()}-${index}@shipnow-test.com`,
  password: 'MockPassword-123',
  role,
  isAvailable: faker.datatype.boolean()
})
const makeOrder = (customerId) => {
  const items = Array.from({ length: faker.number.int({ min: 1, max: 4 }) }, () => ({
    name: faker.commerce.productName(),
    quantity: faker.number.int({ min: 1, max: 5 }),
    price: Number(faker.commerce.price({ min: 10, max: 500 }))
  }))
  return {
    customer: customerId,
    items,
    deliveryAddress: faker.location.streetAddress(),
    total: Number(items.reduce((sum, item) => sum + item.quantity * item.price, 0).toFixed(2)),
    status: pick(Object.values(ORDER_STATUS)),
    priority: pick(Object.values(PRIORITY))
  }
}

class MocksService {
  generateUsers(qty) {
    const count = qtyValue(qty)
    return Array.from({ length: count }, (_, i) => makeUser(pick([USER_ROLES.USER, USER_ROLES.DRIVER, USER_ROLES.ADMIN]), i))
  }

  generateDrivers(qty) {
    const count = qtyValue(qty)
    return Array.from({ length: count }, (_, i) => makeUser(USER_ROLES.DRIVER, i))
  }

  generateOrders(qty) {
    const count = qtyValue(qty)
    return Array.from({ length: count }, () => ({
      customer: new mongoose.Types.ObjectId(),
      ...makeOrder(new mongoose.Types.ObjectId())
    }))
  }

  generatePreview(qty) {
    const count = qtyValue(qty)
    const users = this.generateUsers(count)
    const customers = users.filter(user => user.role !== USER_ROLES.DRIVER && user.role !== USER_ROLES.ADMIN)
    const drivers = this.generateDrivers(Math.max(1, Math.ceil(count / 3)))
    const userIds = customers.map(() => new mongoose.Types.ObjectId())
    const driverIds = drivers.map(() => new mongoose.Types.ObjectId())
    const orders = Array.from({ length: count }, (_, i) => makeOrder(userIds[i % userIds.length]))
    const deliveries = orders.map((order, i) => ({
      order: new mongoose.Types.ObjectId(),
      driver: i % 2 === 0 ? driverIds[i % driverIds.length] : null,
      status: pick(Object.values(DELIVERY_STATUS)),
      priority: order.priority
    }))
    return { users, drivers, orders, deliveries }
  }

  async seed(qty) {
    const count = qtyValue(qty)
    const customers = Array.from({ length: count }, (_, i) => makeUser(USER_ROLES.USER, i))
    const drivers = Array.from({ length: Math.max(1, Math.ceil(count / 3)) }, (_, i) => makeUser(USER_ROLES.DRIVER, i))
    const insertedUsers = await mocksRepository.insertUsers([...customers, ...drivers])
    const customerDocs = insertedUsers.filter(user => user.role === USER_ROLES.USER)
    const driverDocs = insertedUsers.filter(user => user.role === USER_ROLES.DRIVER)
    const ordersData = Array.from({ length: count }, (_, i) => makeOrder(customerDocs[i % customerDocs.length]._id))
    const insertedOrders = await mocksRepository.insertOrders(ordersData)
    const deliveriesData = insertedOrders.map((order, i) => ({
      order: order._id,
      driver: i % 2 === 0 ? driverDocs[i % driverDocs.length]._id : null,
      status: i % 2 === 0 ? DELIVERY_STATUS.ASSIGNED : DELIVERY_STATUS.PENDING,
      priority: order.priority
    }))
    const insertedDeliveries = await mocksRepository.insertDeliveries(deliveriesData)
    return {
      inserted: { users: insertedUsers.length, orders: insertedOrders.length, deliveries: insertedDeliveries.length },
      collections: ['users', 'orders', 'deliveries']
    }
  }

  async clear() {
    await mocksRepository.clearMockData()
    return { message: 'Datos de prueba eliminados.' }
  }
}
export default new MocksService()
