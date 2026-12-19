import { useEffect, useState } from 'react'

export default function CommentForm({
  initialValue = '',
  placeholder = 'Write a comment...',
  submitLabel = 'Comment',
  onSubmit,
  onCancel,
}) {
  const [body, setBody] = useState(initialValue)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setBody(initialValue)
  }, [initialValue])

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = body.trim()
    if (!trimmed) return
    setError('')
    setSubmitting(true)
    try {
      await onSubmit(trimmed)
      if (!initialValue) setBody('')
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not save comment.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        required
        rows={3}
        aria-label={placeholder}
        placeholder={placeholder}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="w-full rounded border p-2 text-sm"
      />
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" disabled={submitting} className="rounded bg-black px-3 py-1.5 text-sm text-white">
          {submitting ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded border px-3 py-1.5 text-sm">
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}