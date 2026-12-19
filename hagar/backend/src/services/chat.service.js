import mongoose from 'mongoose'
import ChatMessage from '../models/ChatMessage.js'
import ChatRoom from '../models/ChatRoom.js'

function httpError(statusCode, message) {
  const err = new Error(message)
  err.statusCode = statusCode
  return err
}

export const chatService = {
  async listRooms(userId) {
    return ChatRoom.find({ members: userId })
      .populate('members', 'name avatarUrl')
      .sort({ updatedAt: -1 })
      .lean()
  },

  async createRoom(userId, { name = '', memberIds = [], communityId = null }) {
    const uniqueMembers = [...new Set([String(userId), ...(memberIds || []).map(String)])]
      .filter((id) => mongoose.isValidObjectId(id))
      .map((id) => new mongoose.Types.ObjectId(id))

    if (uniqueMembers.length < 2 && !communityId) {
      throw httpError(400, 'At least one other member is required for a chat room.')
    }

    const isGroup = uniqueMembers.length > 2 || Boolean(name.trim())

    if (!isGroup && !communityId) {
      const existing = await ChatRoom.findOne({
        isGroup: false,
        communityId: null,
        members: { $all: uniqueMembers, $size: 2 },
      }).lean()
      if (existing) return existing
    }

    return ChatRoom.create({
      name: String(name || '').trim(),
      isGroup,
      communityId: communityId && mongoose.isValidObjectId(communityId) ? communityId : null,
      members: uniqueMembers,
      createdBy: userId,
    })
  },

  async assertMember(userId, roomId) {
    if (!mongoose.isValidObjectId(roomId)) throw httpError(400, 'Invalid room id.')
    const room = await ChatRoom.findOne({ _id: roomId, members: userId }).lean()
    if (!room) throw httpError(403, 'You are not a member of this chat room.')
    return room
  },

  async listMessages(userId, roomId, { limit = 50 } = {}) {
    await this.assertMember(userId, roomId)
    const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 100)

    return ChatMessage.find({ roomId })
      .populate('senderId', 'name avatarUrl')
      .sort({ createdAt: 1 })
      .limit(safeLimit)
      .lean()
  },

  async sendMessage(userId, roomId, body) {
    await this.assertMember(userId, roomId)
    const trimmed = String(body || '').trim()
    if (!trimmed) throw httpError(400, 'Message body is required.')

    const message = await ChatMessage.create({
      roomId,
      senderId: userId,
      body: trimmed,
    })

    await ChatRoom.findByIdAndUpdate(roomId, { updatedAt: new Date() })
    return ChatMessage.findById(message._id).populate('senderId', 'name avatarUrl').lean()
  },
}