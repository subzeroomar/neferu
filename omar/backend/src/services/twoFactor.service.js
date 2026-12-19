import crypto from 'node:crypto'
import { Resend } from 'resend'
import config from '../config/config.js'
import ApiError from '../utils/ApiError.js'

const CODE_TTL_MS = 10 * 60 * 1000
const MAX_ATTEMPTS = 5
const LOCKOUT_MS = 15 * 60 * 1000

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

function hashCode(code) {
  const pepper = process.env.TWO_FA_PEPPER || config.jwtSecret || ''
  return crypto.createHash('sha256').update(`${pepper}:${code}`).digest('hex')
}

export function generateSixDigitCode() {
  return crypto.randomInt(0, 1_000_000).toString().padStart(6, '0')
}

export function createChallengeRecord(code) {
  return {
    codeHash: hashCode(code),
    expiresAt: new Date(Date.now() + CODE_TTL_MS),
    attempts: 0,
    lockedUntil: null,
  }
}

export function clearChallengeRecord() {
  return { codeHash: null, expiresAt: null, attempts: 0, lockedUntil: null }
}

export function verifyChallengeRecord(record, code) {
  if (!record?.codeHash || !record?.expiresAt) {
    return { ok: false, reason: 'No active verification code.' }
  }
  if (record.lockedUntil && new Date(record.lockedUntil) > new Date()) {
    return { ok: false, reason: 'Too many attempts. Try again later.' }
  }
  if (new Date(record.expiresAt) <= new Date()) {
    return { ok: false, reason: 'Verification code has expired.' }
  }

  const incomingHash = hashCode(String(code || '').trim())
  const a = Buffer.from(record.codeHash, 'hex')
  const b = Buffer.from(incomingHash, 'hex')
  const matches = a.length === b.length && crypto.timingSafeEqual(a, b)

  if (!matches) {
    record.attempts = (record.attempts || 0) + 1
    if (record.attempts >= MAX_ATTEMPTS) {
      record.lockedUntil = new Date(Date.now() + LOCKOUT_MS)
      record.attempts = 0
    }
    return { ok: false, reason: 'Invalid verification code.' }
  }

  return { ok: true }
}

export async function sendTwoFactorEmail({ to, code, purpose = 'login' }) {
  if (!resend || !process.env.MAIL_FROM) {
    throw new ApiError(503, 'Email provider is not configured (RESEND_API_KEY / MAIL_FROM).')
  }

  const subject =
    purpose === 'setup'
      ? 'Confirm your Neferu two-factor authentication code'
      : 'Your Neferu sign-in verification code'

  await resend.emails.send({
    from: process.env.MAIL_FROM,
    to,
    subject,
    text: `Your verification code is ${code}. It expires in 10 minutes.`,
  })
}

export const twoFactorService = {
  generateSixDigitCode,
  createChallengeRecord,
  clearChallengeRecord,
  verifyChallengeRecord,
  sendTwoFactorEmail,
}