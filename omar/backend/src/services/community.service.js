import Community from '../models/Community.js'
import Membership from '../models/Membership.js'
import ApiError from '../utils/ApiError.js'

function toSlug(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const communityService = {
  list() {
    return Community.find().sort({ createdAt: -1 }).lean()
  },

  async create(userId, { name, description = '' }) {
    const slug = toSlug(name)
    if (!slug) throw new ApiError(400, 'Community name is required.')
    const exists = await Community.findOne({ slug })
    if (exists) throw new ApiError(409, 'Community slug already exists.')

    const community = await Community.create({ name: name.trim(), slug, description, creatorId: userId })
    await Membership.create({ userId, communityId: community._id, role: 'admin' })
    return community
  },

  async join(userId, communityId) {
    const community = await Community.findById(communityId)
    if (!community) throw new ApiError(404, 'Community not found.')

    return Membership.findOneAndUpdate(
      { userId, communityId },
      { $setOnInsert: { role: 'member' } },
      { upsert: true, new: true }
    )
  },
}