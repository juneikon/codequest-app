import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, Swords, User, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import codequestLogo from '../assets/codequest_logo.png'

const Navigation = ({ user, currentPage, setCurrentPage, onLogout }) => {
  const location = useLocation()
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
    { id: 'lessons', label: 'Lessons', icon: BookOpen, path: '/lessons' },
    { id: 'battles', label: 'Battles', icon: Swords, path: '/battles' },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' }
  ]

  return (
    <nav className="bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <img src={codequestLogo} alt="CodeQuest" className="h-8 w-auto" />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path || 
                             (location.pathname === '/' && item.path === '/dashboard')
              
              return (
                <Link key={item.id} to={item.path}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className={`flex items-center space-x-2 ${
                      isActive 
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white' 
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                    onClick={() => setCurrentPage(item.id)}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </div>

          {/* User Info */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-right">
              <div className="text-white font-semibold">{user.name}</div>
              <div className="text-orange-400 text-sm">{user.rank} • Level {user.level}</div>
            </div>
            
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black"></div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="text-white/70 hover:text-white hover:bg-white/10"
              onClick={onLogout}
            >
              Logout
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" className="text-white">
              <Trophy size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex justify-around">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path || 
                             (location.pathname === '/' && item.path === '/dashboard')
              
              return (
                <Link key={item.id} to={item.path}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`flex flex-col items-center space-y-1 ${
                      isActive 
                        ? 'text-orange-400' 
                        : 'text-white/60 hover:text-white'
                    }`}
                    onClick={() => setCurrentPage(item.id)}
                  >
                    <Icon size={18} />
                    <span className="text-xs">{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation

