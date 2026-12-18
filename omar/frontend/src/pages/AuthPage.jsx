import { useState } from 'react'
import api from '../services/api.js'
import { verifyLoginCode } from '../services/twoFactorService.js'
import TwoFactorSettings from '../components/TwoFactorSettings.jsx'

export default function AuthPage({ user, onAuthSuccess }) {
  const [mode, setMode] = useState('login') // login | register
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [challengeToken, setChallengeToken] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const endpoint = mode === 'register' ? '/auth/register' : '/auth/login'
      const payload = mode === 'register' ? { name, email, password } : { email, password }
      const { data } = await api.post(endpoint, payload)

      if (data.requiresTwoFactor) {
        setChallengeToken(data.challengeToken)
      } else {
        onAuthSuccess?.(data.user)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await verifyLoginCode(challengeToken, otpCode.trim())
      setChallengeToken('')
      setOtpCode('')
      onAuthSuccess?.(data.user)
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid verification code.')
    } finally {
      setLoading(false)
    }
  }

  if (challengeToken) {
    return (
      <form onSubmit={handleVerifyOtp} className="space-y-3">
        <h1>Enter verification code</h1>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={otpCode}
          onChange={(e) => setOtpCode(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>Verify</button>
        {error && <p role="alert">{error}</p>}
      </form>
    )
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-3">
        <h1>{mode === 'login' ? 'Sign in' : 'Create account'}</h1>
        {mode === 'register' && (
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        )}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Continue'}</button>
        <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          Switch to {mode === 'login' ? 'register' : 'login'}
        </button>
        {error && <p role="alert">{error}</p>}
      </form>

      {user && (
        <TwoFactorSettings
          enabled={Boolean(user.twoFactorEnabled)}
          onStatusChange={(enabled) => onAuthSuccess?.({ ...user, twoFactorEnabled: enabled })}
        />
      )}
    </div>
  )
}