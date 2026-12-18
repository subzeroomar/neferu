import { useEffect, useRef, useState } from 'react'
import ChatWindow from '../components/ChatWindow.jsx'
import { createChatSocket, createRoom, listMessages, listRooms } from '../services/chatService.js'

export default function ChatPage() {
  const [rooms, setRooms] = useState([])
  const [activeRoom, setActiveRoom] = useState(null)
  const [messages, setMessages] = useState([])
  const [roomName, setRoomName] = useState('')
  const [memberIdsText, setMemberIdsText] = useState('')
  const [error, setError] = useState('')
  const socketRef = useRef(null)
  const activeRoomIdRef = useRef(null)

  useEffect(() => {
    activeRoomIdRef.current = activeRoom?._id || null
  }, [activeRoom?._id])

  async function refreshRooms() {
    const { data } = await listRooms()
    const list = data.rooms || []
    setRooms(list)
    if (!activeRoomIdRef.current && list.length) setActiveRoom(list[0])
  }

  useEffect(() => {
    refreshRooms().catch((err) => setError(err.response?.data?.message || 'Failed to load rooms.'))

    const socket = createChatSocket()
    socketRef.current = socket
    socket.on('chat:message', (msg) => {
      if (String(msg.roomId) === String(activeRoomIdRef.current)) {
        setMessages((prev) => [...prev, msg])
      }
    })
    socket.connect()

    return () => {
      socket.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!activeRoom?._id) return
    listMessages(activeRoom._id)
      .then(({ data }) => setMessages(data.messages || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load history.'))

    socketRef.current?.emit('chat:join', activeRoom._id, (ack) => {
      if (ack && !ack.success) setError(ack.message)
    })
  }, [activeRoom?._id])

  async function handleCreateRoom(e) {
    e.preventDefault()
    setError('')
    const memberIds = memberIdsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    try {
      const { data } = await createRoom({ name: roomName.trim(), memberIds })
      setRoomName('')
      setMemberIdsText('')
      await refreshRooms()
      setActiveRoom(data.room)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create room.')
    }
  }

  function handleSend(body) {
    return new Promise((resolve, reject) => {
      if (!activeRoom?._id) return reject(new Error('No active room selected.'))
      socketRef.current?.emit('chat:send', { roomId: activeRoom._id, body }, (ack) => {
        if (ack?.success) resolve(ack.message)
        else reject(new Error(ack?.message || 'Send failed.'))
      })
    })
  }

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <div className="space-y-3 rounded border p-3">
        <h1 className="text-lg font-semibold">Rooms</h1>
        <form onSubmit={handleCreateRoom} className="space-y-2">
          <input
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            placeholder="Group name (optional)"
            className="w-full rounded border px-2 py-1 text-sm"
          />
          <input
            required
            value={memberIdsText}
            onChange={(e) => setMemberIdsText(e.target.value)}
            placeholder="User ObjectIds (comma-separated)"
            className="w-full rounded border px-2 py-1 text-sm"
          />
          <button type="submit" className="w-full rounded bg-black py-1.5 text-sm text-white">
            Create room
          </button>
        </form>

        <ul className="space-y-1">
          {rooms.map((r) => (
            <li key={r._id}>
              <button
                type="button"
                onClick={() => setActiveRoom(r)}
                className={`w-full rounded px-2 py-1.5 text-left text-sm ${
                  activeRoom?._id === r._id ? 'bg-gray-200 font-semibold' : 'hover:bg-gray-100'
                }`}
              >
                {r.name || r.members?.map((m) => m.name).join(', ') || r._id}
              </button>
            </li>
          ))}
        </ul>
        {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
      </div>

      <div className="md:col-span-2">
        <ChatWindow room={activeRoom} messages={messages} onSend={handleSend} />
      </div>
    </section>
  )
}