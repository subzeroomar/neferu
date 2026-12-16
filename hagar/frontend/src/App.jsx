import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import DiscussionPage from './pages/DiscussionPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import './App.css'

export default function App() {
  return <BrowserRouter><main className="workspace-start"><nav><Link to="/">Discussion</Link> · <Link to="/chat">Chat</Link></nav><Routes><Route path="/" element={<DiscussionPage/>}/><Route path="/chat" element={<ChatPage/>}/></Routes></main></BrowserRouter>
}
