import api from './api.js'

// TODO(Ali): Connect AI summary UI to a server-side provider.
export const summarizePost = id => api.post(`/posts/${id}/summary`)
