import { io } from 'socket.io-client'
import api from './api.js'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5002'

export const createChatSocket = (token) =>
  io(SOCKET_URL, {
    withCredentials: true,
    autoConnect: false,
    auth: token ? { token } : undefined,
  })

export const listRooms = () => api.get('/chat/rooms')
export const createRoom = (payload) => api.post('/chat/rooms', payload)
export const listMessages = (roomId, params) => api.get(`/chat/rooms/${roomId}/messages`, { params })
export const sendMessage = (roomId, body) => api.post(`/chat/rooms/${roomId}/messages`, { body })