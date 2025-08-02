import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  User, 
  Award, 
  Calendar, 
  TrendingUp, 
  Star,
  Trophy,
  Target,
  Code,
  Flame,
  Shield,
  Crown,
  Edit
} from 'lucide-react'

const Profile = ({ user, setUser }) => {
  const [selectedTab, setSelectedTab] = useState('overview')
  
  const tabs = [
    { id: 'overview', name: 'Overview', icon: User },
    { id: 'achievements', name: 'Achievements', icon: Award },
    { id: 'activity', name: 'Activity', icon: Calendar },
    { id: 'stats', name: 'Statistics', icon: TrendingUp }
  ]

  const [achievements] = useState([
    { 
      id: 1, 
      name: "First Steps", 
      description: "Complete your first lesson",
      icon: "🎯", 
      earned: true, 
      date: "2024-01-15",
      rarity: "common"
    },
    { 
      id: 2, 
      name: "Code Warrior", 
      description: "Win your first coding battle",
      icon: "⚔️", 
      earned: true, 
      date: "2024-01-18",
      rarity: "uncommon"
    },
    { 
      id: 3, 
      name: "Streak Master", 
      description: "Maintain a 7-day learning streak",
      icon: "🔥", 
      earned: true, 
      date: "2024-01-25",
      rarity: "rare"
    },
    { 
      id: 4, 
      name: "Bug Slayer", 
      description: "Fix 50 bugs in coding challenges",
      icon: "🐛", 
      earned: true, 
      date: "2024-02-01",
      rarity: "uncommon"
    },
    { 
      id: 5, 
      name: "Algorithm Master", 
      description: "Complete all algorithm challenges",
      icon: "🧠", 
      earned: false, 
      date: null,
      rarity: "legendary"
    },
    { 
      id: 6, 
      name: "Hokage", 
      description: "Reach the highest ninja rank",
      icon: "👑", 
      earned: false, 
      date: null,
      rarity: "legendary"
    }
  ])

  const [activityData] = useState([
    { date: "2024-02-08", type: "lesson", title: "Completed React Hooks", xp: 200 },
    { date: "2024-02-07", type: "battle", title: "Victory vs Shadow Clone", xp: 150 },
    { date: "2024-02-06", type: "achievement", title: "Earned Bug Slayer badge", xp: 100 },
    { date: "2024-02-05", type: "lesson", title: "Started Algorithm Training", xp: 50 },
    { date: "2024-02-04", type: "battle", title: "Defeat vs Leaf Ninja", xp: 25 }
  ])

  const [stats] = useState({
    totalLessons: 23,
    completedLessons: 15,
    totalBattles: 45,
    battleWins: 28,
    totalXP: 12450,
    currentStreak: 5,
    longestStreak: 12,
    averageScore: 847,
    favoriteLanguage: "JavaScript",
    timeSpent: "127 hours"
  })

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'border-gray-400 bg-gray-400/10'
      case 'uncommon': return 'border-green-400 bg-green-400/10'
      case 'rare': return 'border-blue-400 bg-blue-400/10'
      case 'epic': return 'border-purple-400 bg-purple-400/10'
      case 'legendary': return 'border-yellow-400 bg-yellow-400/10'
      default: return 'border-gray-400 bg-gray-400/10'
    }
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'lesson': return <Code className="text-blue-400" size={16} />
      case 'battle': return <Trophy className="text-orange-400" size={16} />
      case 'achievement': return <Award className="text-yellow-400" size={16} />
      default: return <Star className="text-white" size={16} />
    }
  }

  const xpPercentage = (user.xp / user.xpToNext) * 100

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          <span className="text-orange-400">Ninja</span> Profile
        </h1>
        <p className="text-white/80 text-lg">Your personal admission card and achievements</p>
      </div>

      {/* Personal Admission Card */}
      <Card className="ninja-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-blue-500/20 to-purple-500/20"></div>
        <CardContent className="relative p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Avatar and Basic Info */}
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center relative">
                <span className="text-white font-bold text-4xl">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </span>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-black flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
              <Badge className="rank-badge mb-2">{user.rank}</Badge>
              <p className="text-white/60 text-sm">Ninja ID: #{user.id.toString().padStart(6, '0')}</p>
            </div>

            {/* Stats */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-white/80 mb-2">
                  <span>Level {user.level}</span>
                  <span>{user.xp} / {user.xpToNext} XP</span>
                </div>
                <Progress value={xpPercentage} className="h-3" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white/10 rounded-lg">
                  <div className="text-xl font-bold text-orange-400">{user.completedQuests}</div>
                  <div className="text-white/60 text-sm">Quests</div>
                </div>
                <div className="text-center p-3 bg-white/10 rounded-lg">
                  <div className="text-xl font-bold text-green-400">{user.battleWins}</div>
                  <div className="text-white/60 text-sm">Victories</div>
                </div>
                <div className="text-center p-3 bg-white/10 rounded-lg">
                  <div className="text-xl font-bold text-yellow-400">{user.streak}</div>
                  <div className="text-white/60 text-sm">Streak</div>
                </div>
                <div className="text-center p-3 bg-white/10 rounded-lg">
                  <div className="text-xl font-bold text-blue-400">{user.badges.length}</div>
                  <div className="text-white/60 text-sm">Badges</div>
                </div>
              </div>
            </div>

            {/* Recent Badges */}
            <div>
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Award className="text-orange-400" size={20} />
                Recent Badges
              </h3>
              <div className="space-y-2">
                {user.badges.slice(0, 3).map((badge) => (
                  <div key={badge.id} className="flex items-center gap-3 p-2 bg-white/10 rounded-lg">
                    <div className="achievement-badge text-sm">
                      {badge.icon}
                    </div>
                    <span className="text-white font-medium text-sm">{badge.name}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-3 border-white/20 text-white/80 hover:bg-white/10">
                <Edit size={16} className="mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <Card className="ninja-card">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  variant={selectedTab === tab.id ? "default" : "outline"}
                  className={`flex items-center gap-2 ${
                    selectedTab === tab.id
                      ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                      : 'border-white/20 text-white/80 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedTab(tab.id)}
                >
                  <Icon size={16} />
                  {tab.name}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tab Content */}
      {selectedTab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <Card 
              key={achievement.id} 
              className={`ninja-card ${getRarityColor(achievement.rarity)} ${
                !achievement.earned ? 'opacity-50' : ''
              }`}
            >
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h3 className="text-white font-semibold mb-1">{achievement.name}</h3>
                  <p className="text-white/70 text-sm mb-3">{achievement.description}</p>
                  <Badge variant="outline" className={`text-xs ${getRarityColor(achievement.rarity).replace('bg-', 'border-').replace('/10', '')}`}>
                    {achievement.rarity}
                  </Badge>
                  {achievement.earned && (
                    <p className="text-white/60 text-xs mt-2">
                      Earned: {new Date(achievement.date).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selectedTab === 'activity' && (
        <Card className="ninja-card">
          <CardHeader>
            <CardTitle className="text-white">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activityData.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1">
                    <div className="text-white font-medium">{activity.title}</div>
                    <div className="text-white/60 text-sm">{activity.date}</div>
                  </div>
                  <div className="text-orange-400 font-semibold">+{activity.xp} XP</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {selectedTab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="ninja-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Code className="text-blue-400" />
                Learning Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-white/80">Completed Lessons</span>
                <span className="text-white font-semibold">{stats.completedLessons}/{stats.totalLessons}</span>
              </div>
              <Progress value={(stats.completedLessons / stats.totalLessons) * 100} />
              <div className="flex justify-between">
                <span className="text-white/80">Time Spent</span>
                <span className="text-orange-400 font-semibold">{stats.timeSpent}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Favorite Language</span>
                <span className="text-blue-400 font-semibold">{stats.favoriteLanguage}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="ninja-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="text-yellow-400" />
                Battle Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-white/80">Win Rate</span>
                <span className="text-green-400 font-semibold">
                  {Math.round((stats.battleWins / stats.totalBattles) * 100)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Average Score</span>
                <span className="text-white font-semibold">{stats.averageScore}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Total Battles</span>
                <span className="text-white font-semibold">{stats.totalBattles}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="ninja-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Flame className="text-orange-400" />
                Streaks & XP
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-white/80">Current Streak</span>
                <span className="text-yellow-400 font-semibold">{stats.currentStreak} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Longest Streak</span>
                <span className="text-yellow-400 font-semibold">{stats.longestStreak} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Total XP</span>
                <span className="text-orange-400 font-semibold">{stats.totalXP.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Profile

