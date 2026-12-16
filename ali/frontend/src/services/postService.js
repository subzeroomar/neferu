import api from './api.js'

// TODO(Ali): Implement post/feed CRUD and query parameters.
export const listPosts = params => api.get('/posts', { params })
export const getPost = id => api.get(`/posts/${id}`)
export const createPost = payload => api.post('/posts', payload)
export const updatePost = (id, payload) => api.patch(`/posts/${id}`, payload)
export const deletePost = id => api.delete(`/posts/${id}`)
