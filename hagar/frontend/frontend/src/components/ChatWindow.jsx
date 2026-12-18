import { useState } from 'react'

export default function ChatWindow({ room, messages = [], onSend }) {
  const [body, setBody] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  if (!room) {
    return <section className="rounded border p-4 text-sm text-gray-500">Select or create a room to start chatting.</section>
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = body.trim()
    if (!trimmed) return
    setError('')
    setSending(true)
    try {
      await onSend(trimmed)
      setBody('')
    } catch (err) {
      setError(err.message || 'Failed to send message.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="flex h-96 flex-col justify-between rounded border p-4">
      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {messages.map((m) => (
          <div key={m._id} className="rounded bg-gray-100 p-2 text-sm">
            <div className="text-xs font-semibold">{m.senderId?.name || 'Member'}</div>
            <div>{m.body}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Message room..."
          className="flex-1 rounded border px-3 py-2 text-sm"
        />
        <button type="submit" disabled={sending} className="rounded bg-black px-4 py-2 text-sm text-white">
          {sending ? 'Sending...' : 'Send'}
        </button>
      </form>
      {error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
    </section>
  )
}