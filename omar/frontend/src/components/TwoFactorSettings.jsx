import { useState } from 'react'
import { beginSetup, confirmSetup, disableTwoFactor } from '../services/twoFactorService.js'

export default function TwoFactorSettings({ enabled = false, onStatusChange }) {
  const [phase, setPhase] = useState(enabled ? 'enabled' : 'idle') // idle | pending | enabled
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleStartSetup() {
    setError('')
    setMessage('')
    setLoading(true)
    try {
      const { data } = await beginSetup()
      setPhase('pending')
      setMessage(data.message || 'Verification code sent.')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send setup code.')
    } finally {
      setLoading(false)
    }
  }

  async function handleConfirmSetup(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      await confirmSetup(code.trim())
      setCode('')
      setPhase('enabled')
      setMessage('Two-factor authentication is now enabled.')
      onStatusChange?.(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid code.')
    } finally {
      setLoading(false)
    }
  }

  async function handleDisable(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      await disableTwoFactor(password)
      setPassword('')
      setPhase('idle')
      setMessage('Two-factor authentication disabled.')
      onStatusChange?.(false)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not disable 2FA.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="space-y-3 rounded border p-4">
      <h2>Two-factor authentication</h2>
      <p>Status: <strong>{phase === 'enabled' ? 'Enabled' : 'Disabled'}</strong></p>

      {phase === 'idle' && (
        <button type="button" disabled={loading} onClick={handleStartSetup}>
          {loading ? 'Sending...' : 'Enable email 2FA'}
        </button>
      )}

      {phase === 'pending' && (
        <form onSubmit={handleConfirmSetup} className="space-y-2">
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="6-digit code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Verifying...' : 'Confirm setup'}
          </button>
        </form>
      )}

      {phase === 'enabled' && (
        <form onSubmit={handleDisable} className="space-y-2">
          <input
            type="password"
            placeholder="Current password to disable"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Disabling...' : 'Disable 2FA'}
          </button>
        </form>
      )}

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  )
}