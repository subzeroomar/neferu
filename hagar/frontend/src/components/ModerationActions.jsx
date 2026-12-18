import { useState } from 'react'
import { moderateDeleteComment, moderateDeletePost } from '../services/moderationService.js'

export default function ModerationActions({ canModerate, postId, commentId, onDone }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!canModerate) return null

  async function handleRemove() {
    setBusy(true)
    setError('')
    try {
      if (commentId) {
        await moderateDeleteComment(commentId)
      } else if (postId) {
        await moderateDeletePost(postId)
      }
      onDone?.()
    } catch (err) {
      setError(err.response?.data?.message || 'Moderation action failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={handleRemove}
        className="rounded border border-red-600 px-2 py-1 text-xs text-red-700"
      >
        {busy ? 'Removing...' : commentId ? 'Mod remove comment' : 'Mod delete post'}
      </button>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  )
}