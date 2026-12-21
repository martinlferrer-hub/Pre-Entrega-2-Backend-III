import mocksService from '../services/mocks.service.js'

class MocksController {
  getUsers = (req, res, next) => {
    try { res.json(mocksService.generateUsers(req.query.qty)) } catch (error) { next(error) }
  }
  getDrivers = (req, res, next) => {
    try { res.json(mocksService.generateDrivers(req.query.qty)) } catch (error) { next(error) }
  }
  getPreview = (req, res, next) => {
    try { res.json(mocksService.generatePreview(req.query.qty)) } catch (error) { next(error) }
  }
  seed = async (req, res, next) => {
    try { res.status(201).json(await mocksService.seed(req.query.qty ?? req.body?.qty)) } catch (error) { next(error) }
  }
  clear = async (req, res, next) => {
    try { res.json(await mocksService.clear()) } catch (error) { next(error) }
  }
}
export default new MocksController()
