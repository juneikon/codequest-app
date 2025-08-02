import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  Target, 
  Trophy, 
  Flame, 
  Star, 
  BookOpen, 
  Swords,
  TrendingUp,
  Award
} from 'lucide-react'

const Dashboard = ({ user }) => {
  const [activeQuests] = useState([
    {
      id: 1,
      title: "Master JavaScript Fundamentals",
      description: "Complete 5 JavaScript challenges",
      progress: 60,
      xpReward: 150,
      difficulty: "Genin"
    },
    {
      id: 2,
      title: "React Component Mastery",
      description: "Build 3 interactive React components",
      progress: 30,
      xpReward: 250,
      difficulty: "Chunin"
    },
    {
      id: 3,
      title: "Algorithm Ninja Training",
      description: "Solve 10 algorithm problems",
      progress: 80,
      xpReward: 300,
      difficulty: "Jonin"
    }
  ])

  const [recentAchievements] = useState([
    { id: 1, name: "First Victory", icon: "🏆", date: "2 days ago" },
    { id: 2, name: "Code Master", icon: "💻", date: "1 week ago" },
    { id: 3, name: "Bug Slayer", icon: "🐛", date: "2 weeks ago" }
  ])

  const [leaderboard] = useState([
    { rank: 1, name: "Shadow Clone", xp: 5200, avatar: "🥷" },
    { rank: 2, name: user.name, xp: user.xp, avatar: "👤" },
    { rank: 3, name: "Leaf Ninja", xp: 2100, avatar: "🍃" },
    { rank: 4, name: "Fire Style", xp: 1800, avatar: "🔥" },
    { rank: 5, name: "Wind Walker", xp: 1500, avatar: "💨" }
  ])

  const xpPercentage = (user.xp / user.xpToNext) * 100

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome back, <span className="text-orange-400">{user.name}</span>!
        </h1>
        <p className="text-white/80 text-lg">Ready to continue your ninja coding journey?</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="ninja-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Current Rank</p>
                <p className="text-2xl font-bold text-orange-400">{user.rank}</p>
              </div>
              <Award className="text-orange-400" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Level</p>
                <p className="text-2xl font-bold text-blue-400">{user.level}</p>
              </div>
              <Star className="text-blue-400" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Battle Wins</p>
                <p className="text-2xl font-bold text-green-400">{user.battleWins}</p>
              </div>
              <Trophy className="text-green-400" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Streak</p>
                <p className="text-2xl font-bold text-yellow-400">{user.streak} days</p>
              </div>
              <Flame className="text-yellow-400" size={32} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* XP Progress */}
      <Card className="ninja-card">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="text-orange-400" />
            Experience Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-white/80">
              <span>Level {user.level}</span>
              <span>{user.xp} / {user.xpToNext} XP</span>
            </div>
            <Progress value={xpPercentage} className="h-3" />
            <p className="text-sm text-white/60">
              {user.xpToNext - user.xp} XP needed for next level
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Quests */}
        <Card className="ninja-card">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="text-orange-400" />
              Active Quests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeQuests.map((quest) => (
              <div key={quest.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-white font-semibold">{quest.title}</h3>
                  <Badge variant="outline" className={`
                    ${quest.difficulty === 'Genin' ? 'border-green-400 text-green-400' : ''}
                    ${quest.difficulty === 'Chunin' ? 'border-blue-400 text-blue-400' : ''}
                    ${quest.difficulty === 'Jonin' ? 'border-purple-400 text-purple-400' : ''}
                  `}>
                    {quest.difficulty}
                  </Badge>
                </div>
                <p className="text-white/70 text-sm mb-3">{quest.description}</p>
                <div className="space-y-2">
                  <Progress value={quest.progress} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">{quest.progress}% complete</span>
                    <span className="text-orange-400 font-semibold">+{quest.xpReward} XP</span>
                  </div>
                </div>
                <Button className="ninja-button w-full mt-3" size="sm">
                  Continue Quest
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Leaderboard & Achievements */}
        <div className="space-y-6">
          {/* Recent Achievements */}
          <Card className="ninja-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Award className="text-yellow-400" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAchievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                    <div className="achievement-badge text-lg">
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-sm">{achievement.name}</p>
                      <p className="text-white/60 text-xs">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Mini Leaderboard */}
          <Card className="ninja-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Trophy className="text-gold-400" />
                Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leaderboard.map((player) => (
                  <div 
                    key={player.rank} 
                    className={`flex items-center gap-3 p-2 rounded-lg ${
                      player.name === user.name ? 'bg-orange-500/20 border border-orange-500/30' : 'bg-white/5'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      player.rank === 1 ? 'bg-yellow-500 text-black' :
                      player.rank === 2 ? 'bg-gray-400 text-black' :
                      player.rank === 3 ? 'bg-orange-600 text-white' :
                      'bg-white/20 text-white'
                    }`}>
                      {player.rank}
                    </div>
                    <span className="text-lg">{player.avatar}</span>
                    <div className="flex-1">
                      <p className="text-white font-semibold text-sm">{player.name}</p>
                      <p className="text-white/60 text-xs">{player.xp} XP</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button className="ninja-button h-16 text-lg">
          <BookOpen className="mr-2" size={24} />
          Start New Lesson
        </Button>
        <Button className="ninja-button h-16 text-lg">
          <Swords className="mr-2" size={24} />
          Enter Battle Arena
        </Button>
      </div>
    </div>
  )
}

export default Dashboard

