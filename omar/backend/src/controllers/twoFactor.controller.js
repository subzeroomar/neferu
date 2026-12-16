// TODO(Omar): Implement hashed, expiring email codes and verify attempt limits.
const pending = (_req, res) => res.status(501).json({ success: false, message: 'Two-factor authentication is not implemented yet.' })
export const beginSetup = pending
export const confirmSetup = pending
export const disableTwoFactor = pending
export const verifyLoginCode = pending
