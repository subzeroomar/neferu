import api from './api.js'

// TODO(Ali): Implement vote toggling and returned score state.
export const votePost = (id, value) => api.post(`/votes/${id}`, { value })
export const removeVote = id => api.delete(`/votes/${id}`)
