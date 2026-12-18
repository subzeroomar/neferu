import mongoose from 'mongoose'

const postSchema = new mongoose.Schema(
  {
    communityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Community', required: true, index: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 180 },
    body: { type: String, required: true, maxlength: 10000 },
    score: { type: Number, default: 0 },
  },
  { timestamps: true }
)

export default mongoose.model('Post', postSchema)