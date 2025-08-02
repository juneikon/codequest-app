import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Swords, 
  Trophy, 
  Clock, 
  Users, 
  Zap,
  Target,
  Crown,
  Shield,
  Flame
} from 'lucide-react'

const Battles = ({ user }) => {
  const [selectedMode, setSelectedMode] = useState('quick')
  
  const battleModes = [
    { id: 'quick', name: 'Quick Battle', icon: Zap, description: '5-minute coding challenges' },
    { id: 'ranked', name: 'Ranked Battle', icon: Crown, description: 'Competitive matches for ranking' },
    { id: 'tournament', name: 'Tournament', icon: Trophy, description: 'Multi-round competitions' }
  ]

  const [activeBattles] = useState([
    {
      id: 1,
      title: "JavaScript Fundamentals Showdown",
      participants: 12,
      timeLeft: "2:34",
      difficulty: "Genin",
      prize: "250 XP",
      status: "joining"
    },
    {
      id: 2,
      title: "React Components Challenge",
      participants: 8,
      timeLeft: "5:12",
      difficulty: "Chunin",
      prize: "400 XP",
      status: "in-progress"
    },
    {
      id: 3,
      title: "Algorithm Masters Arena",
      participants: 24,
      timeLeft: "Starting in 10:45",
      difficulty: "Jonin",
      prize: "600 XP + Badge",
      status: "upcoming"
    }
  ])

  const [recentBattles] = useState([
    {
      id: 1,
      opponent: "Shadow Clone",
      result: "victory",
      score: "850 vs 720",
      xpGained: 150,
      date: "2 hours ago"
    },
    {
      id: 2,
      opponent: "Leaf Ninja",
      result: "defeat",
      score: "680 vs 790",
      xpGained: 50,
      date: "1 day ago"
    },
    {
      id: 3,
      opponent: "Fire Style",
      result: "victory",
      score: "920 vs 650",
      xpGained: 200,
      date: "2 days ago"
    }
  ])

  const [battleStats] = useState({
    totalBattles: 45,
    wins: 28,
    losses: 17,
    winRate: 62,
    currentStreak: 3,
    bestStreak: 8,
    totalXP: 12500,
    rank: "Silver"
  })

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Genin': return 'border-green-400 text-green-400'
      case 'Chunin': return 'border-blue-400 text-blue-400'
      case 'Jonin': return 'border-purple-400 text-purple-400'
      default: return 'border-gray-400 text-gray-400'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'joining': return 'bg-green-500'
      case 'in-progress': return 'bg-orange-500'
      case 'upcoming': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          <span className="text-orange-400">Battle</span> Arena
        </h1>
        <p className="text-white/80 text-lg">Test your skills against other ninja coders</p>
      </div>

      {/* Battle Mode Selection */}
      <Card className="ninja-card">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {battleModes.map((mode) => {
              const Icon = mode.icon
              return (
                <Button
                  key={mode.id}
                  variant={selectedMode === mode.id ? "default" : "outline"}
                  className={`h-auto p-4 flex flex-col items-center gap-2 ${
                    selectedMode === mode.id
                      ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                      : 'border-white/20 text-white/80 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedMode(mode.id)}
                >
                  <Icon size={24} />
                  <div className="text-center">
                    <div className="font-semibold">{mode.name}</div>
                    <div className="text-xs opacity-80">{mode.description}</div>
                  </div>
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Battle Stats */}
        <Card className="ninja-card">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Shield className="text-orange-400" />
              Battle Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-2xl font-bold text-green-400">{battleStats.wins}</div>
                <div className="text-white/60 text-sm">Wins</div>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-2xl font-bold text-red-400">{battleStats.losses}</div>
                <div className="text-white/60 text-sm">Losses</div>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-2xl font-bold text-blue-400">{battleStats.winRate}%</div>
                <div className="text-white/60 text-sm">Win Rate</div>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-2xl font-bold text-yellow-400">{battleStats.currentStreak}</div>
                <div className="text-white/60 text-sm">Streak</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-white/80">
                <span>Battle Rank</span>
                <Badge className="bg-gradient-to-r from-gray-400 to-gray-600">
                  {battleStats.rank}
                </Badge>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Total XP Earned</span>
                <span className="text-orange-400 font-semibold">{battleStats.totalXP.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Best Streak</span>
                <span className="text-yellow-400 font-semibold">{battleStats.bestStreak}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Active Battles */}
        <Card className="ninja-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Swords className="text-orange-400" />
              Active Battles
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeBattles.map((battle) => (
              <div key={battle.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-semibold">{battle.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-white/70">
                      <div className="flex items-center gap-1">
                        <Users size={14} />
                        {battle.participants} participants
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {battle.timeLeft}
                      </div>
                    </div>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(battle.status)}`}></div>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <Badge 
                    variant="outline" 
                    className={getDifficultyColor(battle.difficulty)}
                  >
                    {battle.difficulty}
                  </Badge>
                  <span className="text-orange-400 font-semibold">{battle.prize}</span>
                </div>

                <Button 
                  className={`w-full ${
                    battle.status === 'joining' ? 'ninja-button' :
                    battle.status === 'in-progress' ? 'bg-orange-600 hover:bg-orange-700' :
                    'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {battle.status === 'joining' ? 'Join Battle' :
                   battle.status === 'in-progress' ? 'Spectate' :
                   'Set Reminder'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Battles */}
      <Card className="ninja-card">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="text-orange-400" />
            Recent Battles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentBattles.map((battle) => (
              <div key={battle.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    battle.result === 'victory' ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {battle.result === 'victory' ? 
                      <Trophy size={16} className="text-white" /> : 
                      <Swords size={16} className="text-white" />
                    }
                  </div>
                  <div>
                    <div className="text-white font-semibold">vs {battle.opponent}</div>
                    <div className="text-white/60 text-sm">{battle.score}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-orange-400 font-semibold">+{battle.xpGained} XP</div>
                  <div className="text-white/60 text-sm">{battle.date}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button className="ninja-button h-16 text-lg">
          <Flame className="mr-2" size={24} />
          Find Quick Match
        </Button>
        <Button className="ninja-button h-16 text-lg">
          <Crown className="mr-2" size={24} />
          Join Ranked Queue
        </Button>
      </div>
    </div>
  )
}

export default Battles

