import User from '../models/User.js'
import ApiError from '../utils/ApiError.js'

export const userService = {
  async getMe(userId) {
    const user = await User.findById(userId)
      .select('name email avatarUrl bio twoFactorEnabled createdAt')
      .lean()
    if (!user) throw new ApiError(404, 'User not found.')
    return user
  },

  async updateMe(userId, { name, bio, avatarUrl }) {
    const updates = {}
    if (typeof name === 'string' && name.trim()) updates.name = name.trim()
    if (typeof bio === 'string') updates.bio = bio.trim()
    if (typeof avatarUrl === 'string') updates.avatarUrl = avatarUrl.trim()

    const user = await User.findByIdAndUpdate(userId, updates, { new: true })
      .select('name email avatarUrl bio twoFactorEnabled')
      .lean()
    if (!user) throw new ApiError(404, 'User not found.')
    return user
  },
}