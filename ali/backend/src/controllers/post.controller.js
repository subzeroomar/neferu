// TODO(Ali): Implement create/read/edit/delete and feed handlers.
const pending = (_req, res) => res.status(501).json({ success: false, message: 'Posts are not implemented yet.' })
export const listPosts = pending
export const getPost = pending
export const createPost = pending
export const updatePost = pending
export const deletePost = pending
