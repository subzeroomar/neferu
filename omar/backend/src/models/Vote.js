import mongoose from 'mongoose'

const voteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
    value: { type: Number, enum: [-1, 1], required: true },
  },
  { timestamps: true }
)

voteSchema.index({ userId: 1, postId: 1 }, { unique: true })

export default mongoose.model('Vote', voteSchema)