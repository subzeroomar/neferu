import { Router } from 'express'
import { beginSetup, confirmSetup, disableTwoFactor, verifyLoginCode } from '../controllers/twoFactor.controller.js'

const router = Router()
router.post('/setup', beginSetup)
router.post('/confirm-setup', confirmSetup)
router.post('/disable', disableTwoFactor)
router.post('/verify', verifyLoginCode)
export default router
