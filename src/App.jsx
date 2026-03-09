import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'

import Dashboard from './components/Dashboard'
import Lessons from './components/Lessons'
import Battles from './components/Battles'
import Profile from './components/Profile'
import Navigation from './components/Navigation'
import AuthPage from './components/AuthPage'
import { apiClient } from './lib/apiClient'

function App() {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => window.localStorage.getItem('cq_auth_token'))
  const [loadingUser, setLoadingUser] = useState(!!token)
  const [currentPage, setCurrentPage] = useState('dashboard')

  useEffect(() => {
    const fetchMe = async () => {
      if (!token) return
      try {
        const res = await apiClient.get('/auth/me')
        setUser({
          ...res.user,
          level: 1,
          xp: 0,
          xpToNext: 1000,
          battleWins: 0,
          streak: 0,
        })
      } catch {
        setToken(null)
        window.localStorage.removeItem('cq_auth_token')
      } finally {
        setLoadingUser(false)
      }
    }
    fetchMe()
  }, [token])

  const handleAuthenticated = (authedUser, newToken) => {
    setToken(newToken)
    setUser({
      ...authedUser,
      level: 1,
      xp: 0,
      xpToNext: 1000,
      battleWins: 0,
      streak: 0,
    })
  }

  const handleLogout = () => {
    setUser(null)
    setToken(null)
    window.localStorage.removeItem('cq_auth_token')
  }

  if (!token || !user) {
    if (loadingUser) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-amber-900">
          <div className="text-amber-200 text-lg font-semibold animate-pulse">
            Loading your player data...
          </div>
        </div>
      )
    }

    return <AuthPage onAuthenticated={handleAuthenticated} />
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-orange-900">
        <Navigation user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={handleLogout} />
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/lessons" element={<Lessons user={user} />} />
            <Route path="/battles" element={<Battles user={user} />} />
            <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

