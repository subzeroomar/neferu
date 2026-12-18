import mongoose from 'mongoose'
import Comment from '../models/Comment.js'
import Community from '../models/Community.js'
import Membership from '../models/Membership.js'
import Post from '../models/Post.js'

function httpError(statusCode, message) {
  const err = new Error(message)
  err.statusCode = statusCode
  return err
}

async function assertCommunityModerator(userId, communityId) {
  const community = await Community.findById(communityId).select('creatorId').lean()
  if (!community) throw httpError(404, 'Community not found.')

  if (String(community.creatorId) === String(userId)) return true

  const membership = await Membership.findOne({ userId, communityId }).select('role').lean()
  if (membership && ['moderator', 'admin'].includes(membership.role)) return true

  throw httpError(403, 'Only the community creator or a moderator can perform this action.')
}

export const moderationService = {
  async deletePost(userId, postId) {
    if (!mongoose.isValidObjectId(postId)) throw httpError(400, 'Invalid post id.')

    const post = await Post.findById(postId)
    if (!post) throw httpError(404, 'Post not found.')

    await assertCommunityModerator(userId, post.communityId)
    await Comment.deleteMany({ postId: post._id })
    await post.deleteOne()

    return { deletedPostId: post._id }
  },

  async deleteComment(userId, commentId) {
    if (!mongoose.isValidObjectId(commentId)) throw httpError(400, 'Invalid comment id.')

    const comment = await Comment.findById(commentId)
    if (!comment) throw httpError(404, 'Comment not found.')

    const post = await Post.findById(comment.postId).select('communityId').lean()
    if (!post) throw httpError(404, 'Associated post not found.')

    await assertCommunityModerator(userId, post.communityId)
    comment.isDeleted = true
    comment.body = '[removed by moderator]'
    await comment.save()

    return { deletedCommentId: comment._id, isDeleted: true }
  },
}