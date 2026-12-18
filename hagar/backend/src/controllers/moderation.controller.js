// TODO(Hagar): Enforce community-creator permissions before deleting content.
export const moderationPending = (_req, res) => res.status(501).json({ success: false, message: 'Moderation is not implemented yet.' })
