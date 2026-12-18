import { useEffect, useState } from 'react'
import api from '../services/api.js'

export default function CommunityPage({ user }) {
  const [communities, setCommunities] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  async function load() {
    const { data } = await api.get('/communities')
    setCommunities(data.communities || [])
  }

  useEffect(() => {
    load().catch(() => setError('Could not load communities.'))
  }, [])

  async function handleCreate(e) {
    e.preventDefault()
    setError('')
    try {
      await api.post('/communities', { name, description })
      setName('')
      setDescription('')
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create community.')
    }
  }

  async function handleJoin(id) {
    try {
      await api.post(`/communities/${id}/join`)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join community.')
    }
  }

  return (
    <div className="space-y-6">
      <h1>Communities</h1>
      {error && <p role="alert">{error}</p>}

      {user && (
        <form onSubmit={handleCreate} className="space-y-2">
          <input placeholder="Community name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <button type="submit">Create community</button>
        </form>
      )}

      <ul className="space-y-2">
        {communities.map((c) => (
          <li key={c._id} className="flex items-center justify-between rounded border p-3">
            <div>
              <strong>{c.name}</strong>
              <p>{c.description}</p>
            </div>
            {user && (
              <button type="button" onClick={() => handleJoin(c._id)}>
                Join
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}