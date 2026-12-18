import { useState } from 'react'
import CommentForm from './CommentForm.jsx'
import ModerationActions from './ModerationActions.jsx'

function CommentNode({ comment, currentUserId, canModerate, onReply, onEdit, onDelete, onModerated }) {
  const [replying, setReplying] = useState(false)
  const [editing, setEditing] = useState(false)

  const authorId = comment.authorId?._id || comment.authorId
  const isOwner = Boolean(currentUserId && authorId && String(currentUserId) === String(authorId))

  return (
    <div className="space-y-2 rounded border p-3">
      <div className="flex items-center justify-between text-xs text-gray-600">
        <span>{comment.authorId?.name || 'Member'}</span>
        <span>{comment.createdAt ? new Date(comment.createdAt).toLocaleString() : ''}</span>
      </div>

      {editing ? (
        <CommentForm
          initialValue={comment.body}
          submitLabel="Save edit"
          onSubmit={async (body) => {
            await onEdit(comment._id, body)
            setEditing(false)
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <p className="text-sm">{comment.isDeleted ? '[deleted]' : comment.body}</p>
      )}

      {!comment.isDeleted && (
        <div className="flex flex-wrap gap-2 text-xs">
          <button type="button" onClick={() => setReplying((v) => !v)} className="underline">
            Reply
          </button>
          {isOwner && (
            <>
              <button type="button" onClick={() => setEditing(true)} className="underline">
                Edit
              </button>
              <button type="button" onClick={() => onDelete(comment._id)} className="text-red-700 underline">
                Delete
              </button>
            </>
          )}
          <ModerationActions canModerate={canModerate} commentId={comment._id} onDone={onModerated} />
        </div>
      )}

      {replying && (
        <div className="pl-4">
          <CommentForm
            placeholder="Write a reply..."
            submitLabel="Reply"
            onSubmit={async (body) => {
              await onReply(body, comment._id)
              setReplying(false)
            }}
            onCancel={() => setReplying(false)}
          />
        </div>
      )}

      {comment.replies?.length > 0 && (
        <div className="mt-2 space-y-2 border-l-2 pl-3">
          {comment.replies.map((reply) => (
            <CommentNode
              key={reply._id}
              comment={reply}
              currentUserId={currentUserId}
              canModerate={canModerate}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
              onModerated={onModerated}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function CommentThread({
  comments = [],
  currentUserId,
  canModerate = false,
  onReply,
  onEdit,
  onDelete,
  onModerated,
}) {
  if (!comments.length) {
    return <p className="text-sm text-gray-500">No comments yet.</p>
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <CommentNode
          key={comment._id}
          comment={comment}
          currentUserId={currentUserId}
          canModerate={canModerate}
          onReply={onReply}
          onEdit={onEdit}
          onDelete={onDelete}
          onModerated={onModerated}
        />
      ))}
    </div>
  )
}