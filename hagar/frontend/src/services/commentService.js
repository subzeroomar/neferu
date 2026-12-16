import api from './api.js'

// TODO(Hagar): Implement nested comment/reply CRUD.
export const listComments = postId => api.get(`/posts/${postId}/comments`)
export const createComment = (postId, payload) => api.post(`/posts/${postId}/comments`, payload)
export const updateComment = (id, payload) => api.patch(`/comments/${id}`, payload)
export const deleteComment = id => api.delete(`/comments/${id}`)
