import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import {
  beginSetup,
  confirmSetup,
  disableTwoFactor,
  verifyLoginCode,
} from '../controllers/twoFactor.controller.js'
import { requireAuth } from '../middleware/auth.middleware.js'

const otpLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false })

const router = Router()
router.post('/setup', requireAuth, otpLimiter, beginSetup)
router.post('/confirm-setup', requireAuth, otpLimiter, confirmSetup)
router.post('/disable', requireAuth, otpLimiter, disableTwoFactor)
router.post('/verify', otpLimiter, verifyLoginCode)
export default router