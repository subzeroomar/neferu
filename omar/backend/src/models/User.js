import mongoose from 'mongoose'

const challengeSchema = new mongoose.Schema(
  {
    codeHash: { type: String, default: null },
    expiresAt: { type: Date, default: null },
    attempts: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
  },
  { _id: false }
)

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    avatarUrl: { type: String, default: '' },
    bio: { type: String, default: '', maxlength: 300 },
    twoFactorEnabled: { type: Boolean, default: false },
    twoFactorPending: { type: challengeSchema, default: () => ({}) },
    twoFactorLoginChallenge: { type: challengeSchema, default: () => ({}) },
  },
  { timestamps: true }
)

export default mongoose.model('User', userSchema)