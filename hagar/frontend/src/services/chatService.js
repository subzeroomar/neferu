import { io } from 'socket.io-client'

// TODO(Hagar): Add room selection and authenticated message events.
export const createChatSocket = () => io('http://localhost:5002', { withCredentials: true, autoConnect: false })
