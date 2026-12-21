import { Router } from 'express'
import mocksController from '../controllers/mocks.controller.js'

const router = Router()
router.get('/users', mocksController.getUsers)
router.get('/drivers', mocksController.getDrivers)
router.get('/preview', mocksController.getPreview)
router.post('/seed', mocksController.seed)
router.delete('/seed', mocksController.clear)
export default router
