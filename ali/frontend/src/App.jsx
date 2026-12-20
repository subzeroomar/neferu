import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import HomeFeedPage from './pages/HomeFeedPage.jsx'
import CreatePostPage from './pages/CreatePostPage.jsx'
import PostDetailPage from './pages/PostDetailPage.jsx'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <main className="workspace-start">
        <nav>
          <Link to="/" className="flex items-center gap-2">
            <img src="/neferu-logo.webp" alt="Neferu" className="h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <Link to="/">Feed</Link>
            <span className="text-neferu-ochre">·</span>
            <Link to="/posts/new">Create post</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<HomeFeedPage />} />
          <Route path="/posts/new" element={<CreatePostPage />} />
          <Route path="/posts/:postId" element={<PostDetailPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}