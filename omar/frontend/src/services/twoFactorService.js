import api from './api.js'

// TODO(Omar): Connect the settings UI to the 2FA API endpoints.
export const beginSetup = () => api.post('/auth/2fa/setup')
export const confirmSetup = code => api.post('/auth/2fa/confirm-setup', { code })
export const disableTwoFactor = password => api.post('/auth/2fa/disable', { password })
export const verifyLoginCode = (challengeToken, code) => api.post('/auth/2fa/verify', { challengeToken, code })
