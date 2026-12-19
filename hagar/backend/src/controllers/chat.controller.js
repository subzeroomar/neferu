import { chatService } from '../services/chat.service.js'

export const listRooms = async (req, res, next) => {
  try {
    const rooms = await chatService.listRooms(req.user.id)
    res.json({ success: true, rooms })
  } catch (err) {
    next(err)
  }
}

export const createRoom = async (req, res, next) => {
  try {
    const room = await chatService.createRoom(req.user.id, req.body)
    res.status(201).json({ success: true, room })
  } catch (err) {
    next(err)
  }
}

export const listMessages = async (req, res, next) => {
  try {
    const messages = await chatService.listMessages(req.user.id, req.params.roomId, req.query)
    res.json({ success: true, messages })
  } catch (err) {
    next(err)
  }
}

export const sendMessage = async (req, res, next) => {
  try {
    const message = await chatService.sendMessage(req.user.id, req.params.roomId, req.body?.body)
    req.app.get('io')?.to(`room:${req.params.roomId}`).emit('chat:message', message)
    res.status(201).json({ success: true, message })
  } catch (err) {
    next(err)
  }
}