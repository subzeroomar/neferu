import mongoose from 'mongoose'

const membershipSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    communityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Community', required: true },
    role: { type: String, enum: ['member', 'moderator', 'admin'], default: 'member' },
  },
  { timestamps: true }
)

membershipSchema.index({ userId: 1, communityId: 1 }, { unique: true })

export default mongoose.model('Membership', membershipSchema)