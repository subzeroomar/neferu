// TODO(Hagar): Load post comments and wire nested reply/edit/moderation actions.
import CommentForm from '../components/CommentForm.jsx'
import CommentThread from '../components/CommentThread.jsx'
import ModerationActions from '../components/ModerationActions.jsx'

export default function DiscussionPage() { return <section><h1>Discussion</h1><CommentForm/><CommentThread/><ModerationActions/></section> }
