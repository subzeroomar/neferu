import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import HomeFeedPage from './pages/HomeFeedPage.jsx'
import CreatePostPage from './pages/CreatePostPage.jsx'
import PostDetailPage from './pages/PostDetailPage.jsx'
import './App.css'

export default function App() {
  return <BrowserRouter><main className="workspace-start"><nav><Link to="/">Feed</Link> · <Link to="/posts/new">Create post</Link></nav><Routes><Route path="/" element={<HomeFeedPage/>}/><Route path="/posts/new" element={<CreatePostPage/>}/><Route path="/posts/:postId" element={<PostDetailPage/>}/></Routes></main></BrowserRouter>
}
