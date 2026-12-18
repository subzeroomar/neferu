import { moderationService } from '../services/moderation.service.js'

export const deleteModeratedPost = async (req, res, next) => {
  try {
    const result = await moderationService.deletePost(req.user.id, req.params.postId)
    res.json({ success: true, ...result })
  } catch (err) {
    next(err)
  }
}

export const deleteModeratedComment = async (req, res, next) => {
  try {
    const result = await moderationService.deleteComment(req.user.id, req.params.commentId)
    res.json({ success: true, ...result })
  } catch (err) {
    next(err)
  }
}