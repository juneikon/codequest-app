import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

// Import components (to be created)
import Dashboard from './components/Dashboard'
import Lessons from './components/Lessons'
import Battles from './components/Battles'
import Profile from './components/Profile'
import Navigation from './components/Navigation'

// Mock user data
const mockUser = {
  id: 1,
  name: "Ninja Coder",
  rank: "Genin",
  level: 12,
  xp: 2450,
  xpToNext: 3000,
  avatar: "/src/assets/ninja_rank_icons.png",
  badges: [
    { id: 1, name: "First Quest", icon: "🎯" },
    { id: 2, name: "Code Warrior", icon: "⚔️" },
    { id: 3, name: "Bug Hunter", icon: "🐛" }
  ],
  completedQuests: 15,
  battleWins: 8,
  streak: 5
}

function App() {
  const [user, setUser] = useState(mockUser)
  const [currentPage, setCurrentPage] = useState('dashboard')

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-orange-900">
        <Navigation user={user} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/lessons" element={<Lessons user={user} />} />
            <Route path="/battles" element={<Battles user={user} />} />
            <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

