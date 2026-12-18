import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema(
  {
    postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true, index: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment', default: null, index: true },
    body: { type: String, required: true, maxlength: 4000 },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.model('Comment', commentSchema)