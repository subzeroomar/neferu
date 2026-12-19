import api from './api.js'

export const moderateDeletePost = (postId) => api.delete(`/moderation/posts/${postId}`)
export const moderateDeleteComment = (commentId) => api.delete(`/moderation/comments/${commentId}`)