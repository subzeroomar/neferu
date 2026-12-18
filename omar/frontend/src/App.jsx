// omar/frontend/src/App.jsx
import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import api from './services/api.js'
import Layout from './components/Layout.jsx'
import AuthPage from './pages/AuthPage.jsx'
import CommunityPage from './pages/CommunityPage.jsx'

export default function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => setUser(null))
  }, [])

  async function handleLogout() {
    await api.post('/auth/logout')
    setUser(null)
  }

  return (
    <BrowserRouter>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<CommunityPage user={user} />} />
          <Route path="/auth" element={<AuthPage user={user} onAuthSuccess={setUser} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}