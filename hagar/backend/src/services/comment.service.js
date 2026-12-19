import mongoose from 'mongoose'
import Comment from '../models/Comment.js'
import Post from '../models/Post.js'

function httpError(statusCode, message) {
  const err = new Error(message)
  err.statusCode = statusCode
  return err
}

function buildTree(comments) {
  const map = new Map()
  const roots = []

  for (const c of comments) {
    map.set(String(c._id), { ...c, replies: [] })
  }

  for (const c of comments) {
    const node = map.get(String(c._id))
    if (c.parentId && map.has(String(c.parentId))) {
      map.get(String(c.parentId)).replies.push(node)
    } else {
      roots.push(node)
    }
  }

  return roots
}

export const commentService = {
  async listByPost(postId) {
    if (!mongoose.isValidObjectId(postId)) throw httpError(400, 'Invalid post id.')

    const rows = await Comment.find({ postId })
      .populate('authorId', 'name avatarUrl')
      .sort({ createdAt: 1 })
      .lean()

    const sanitized = rows.map((row) => ({
      ...row,
      body: row.isDeleted ? '[deleted]' : row.body,
    }))

    return buildTree(sanitized)
  },

  async create(userId, postId, { body, parentId = null }) {
    if (!mongoose.isValidObjectId(postId)) throw httpError(400, 'Invalid post id.')
    const trimmed = String(body || '').trim()
    if (!trimmed) throw httpError(400, 'Comment body is required.')

    const post = await Post.findById(postId).select('_id').lean()
    if (!post) throw httpError(404, 'Post not found.')

    let resolvedParentId = null
    if (parentId) {
      if (!mongoose.isValidObjectId(parentId)) throw httpError(400, 'Invalid parent comment id.')
      const parent = await Comment.findOne({ _id: parentId, postId }).select('_id').lean()
      if (!parent) throw httpError(404, 'Parent comment not found on this post.')
      resolvedParentId = parent._id
    }

    const created = await Comment.create({
      postId,
      authorId: userId,
      parentId: resolvedParentId,
      body: trimmed,
    })

    return Comment.findById(created._id).populate('authorId', 'name avatarUrl').lean()
  },

  async update(userId, commentId, { body }) {
    if (!mongoose.isValidObjectId(commentId)) throw httpError(400, 'Invalid comment id.')
    const trimmed = String(body || '').trim()
    if (!trimmed) throw httpError(400, 'Comment body is required.')

    const comment = await Comment.findById(commentId)
    if (!comment) throw httpError(404, 'Comment not found.')
    if (comment.isDeleted) throw httpError(400, 'Cannot edit a deleted comment.')
    if (String(comment.authorId) !== String(userId)) {
      throw httpError(403, 'You can only edit your own comments.')
    }

    comment.body = trimmed
    await comment.save()
    return Comment.findById(comment._id).populate('authorId', 'name avatarUrl').lean()
  },

  async remove(userId, commentId) {
    if (!mongoose.isValidObjectId(commentId)) throw httpError(400, 'Invalid comment id.')

    const comment = await Comment.findById(commentId)
    if (!comment) throw httpError(404, 'Comment not found.')
    if (String(comment.authorId) !== String(userId)) {
      throw httpError(403, 'You can only delete your own comments.')
    }

    comment.isDeleted = true
    comment.body = '[deleted]'
    await comment.save()
    return { id: comment._id, isDeleted: true }
  },
}