import { commentService } from '../services/comment.service.js'

export const listComments = async (req, res, next) => {
  try {
    const comments = await commentService.listByPost(req.params.postId)
    res.json({ success: true, comments })
  } catch (err) {
    next(err)
  }
}

export const createComment = async (req, res, next) => {
  try {
    const comment = await commentService.create(req.user.id, req.params.postId, req.body)
    res.status(201).json({ success: true, comment })
  } catch (err) {
    next(err)
  }
}

export const updateComment = async (req, res, next) => {
  try {
    const comment = await commentService.update(req.user.id, req.params.commentId, req.body)
    res.json({ success: true, comment })
  } catch (err) {
    next(err)
  }
}

export const deleteComment = async (req, res, next) => {
  try {
    const result = await commentService.remove(req.user.id, req.params.commentId)
    res.json({ success: true, ...result })
  } catch (err) {
    next(err)
  }
}