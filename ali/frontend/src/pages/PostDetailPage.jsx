// TODO(Ali): Implement post details, editing/deletion, votes, and AI summary.
import AISummary from '../components/AISummary.jsx'
import PostCard from '../components/PostCard.jsx'
import VoteControls from '../components/VoteControls.jsx'

export default function PostDetailPage() { return <section><h1>Post details</h1><PostCard/><VoteControls/><AISummary/></section> }
