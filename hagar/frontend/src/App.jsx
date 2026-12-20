import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import DiscussionPage from './pages/DiscussionPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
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
            <Link to="/">Discussion</Link>
            <span className="text-neferu-ochre">·</span>
            <Link to="/chat">Chat</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<DiscussionPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}