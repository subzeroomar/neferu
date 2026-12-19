import { useCallback, useEffect, useState } from 'react'
import CommentForm from '../components/CommentForm.jsx'
import CommentThread from '../components/CommentThread.jsx'
import ModerationActions from '../components/ModerationActions.jsx'
import { createComment, deleteComment, listComments, updateComment } from '../services/commentService.js'

export default function DiscussionPage({ currentUserId = null, canModerate = false }) {
  const [postId, setPostId] = useState('')
  const [comments, setComments] = useState([])
  const [error, setError] = useState('')

  const loadComments = useCallback(async (targetPostId) => {
    if (!targetPostId.trim()) return
    setError('')
    try {
      const { data } = await listComments(targetPostId.trim())
      setComments(data.comments || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load comments.')
    }
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const initialPostId = params.get('postId') || ''
    if (initialPostId) {
      setPostId(initialPostId)
      loadComments(initialPostId)
    }
  }, [loadComments])

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold">Discussion</h1>
        <ModerationActions canModerate={canModerate} postId={postId || null} onDone={() => setComments([])} />
      </div>

      <div className="flex gap-2">
        <input
          value={postId}
          onChange={(e) => setPostId(e.target.value)}
          placeholder="Paste Post ObjectId"
          className="flex-1 rounded border px-3 py-2 text-sm"
        />
        <button type="button" onClick={() => loadComments(postId)} className="rounded border px-3 py-2 text-sm">
          Load thread
        </button>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      {postId && (
        <>
          <CommentForm
            onSubmit={async (body) => {
              await createComment(postId, { body })
              await loadComments(postId)
            }}
          />
          <CommentThread
            comments={comments}
            currentUserId={currentUserId}
            canModerate={canModerate}
            onReply={async (body, parentId) => {
              await createComment(postId, { body, parentId })
              await loadComments(postId)
            }}
            onEdit={async (commentId, body) => {
              await updateComment(commentId, { body })
              await loadComments(postId)
            }}
            onDelete={async (commentId) => {
              await deleteComment(commentId)
              await loadComments(postId)
            }}
            onModerated={() => loadComments(postId)}
          />
        </>
      )}
    </section>
  )
}