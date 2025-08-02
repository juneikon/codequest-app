import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  Award,
  Clock,
  Code,
  Trophy,
  Star,
  Flame,
  BarChart3
} from 'lucide-react'

const ProgressTracker = ({ user }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('week')
  
  const periods = [
    { id: 'week', name: 'This Week' },
    { id: 'month', name: 'This Month' },
    { id: 'year', name: 'This Year' },
    { id: 'all', name: 'All Time' }
  ]

  const [progressData] = useState({
    week: {
      xpGained: 450,
      lessonsCompleted: 3,
      battlesWon: 2,
      timeSpent: '8.5 hours',
      streak: 5,
      achievements: 1
    },
    month: {
      xpGained: 2450,
      lessonsCompleted: 15,
      battlesWon: 8,
      timeSpent: '42 hours',
      streak: 12,
      achievements: 4
    },
    year: {
      xpGained: 12450,
      lessonsCompleted: 45,
      battlesWon: 28,
      timeSpent: '127 hours',
      streak: 15,
      achievements: 12
    },
    all: {
      xpGained: 12450,
      lessonsCompleted: 45,
      battlesWon: 28,
      timeSpent: '127 hours',
      streak: 15,
      achievements: 12
    }
  })

  const [skillProgress] = useState([
    { skill: 'JavaScript', level: 8, xp: 2400, maxXp: 3000, color: 'bg-yellow-500' },
    { skill: 'React', level: 6, xp: 1800, maxXp: 2500, color: 'bg-blue-500' },
    { skill: 'Algorithms', level: 4, xp: 1200, maxXp: 2000, color: 'bg-purple-500' },
    { skill: 'CSS', level: 7, xp: 2100, maxXp: 2800, color: 'bg-pink-500' },
    { skill: 'Node.js', level: 3, xp: 800, maxXp: 1500, color: 'bg-green-500' }
  ])

  const [weeklyActivity] = useState([
    { day: 'Mon', xp: 120, lessons: 1, battles: 0 },
    { day: 'Tue', xp: 80, lessons: 0, battles: 1 },
    { day: 'Wed', xp: 200, lessons: 2, battles: 1 },
    { day: 'Thu', xp: 0, lessons: 0, battles: 0 },
    { day: 'Fri', xp: 150, lessons: 1, battles: 1 },
    { day: 'Sat', xp: 300, lessons: 2, battles: 2 },
    { day: 'Sun', xp: 100, lessons: 1, battles: 0 }
  ])

  const [recentMilestones] = useState([
    {
      id: 1,
      title: "JavaScript Master",
      description: "Completed 20 JavaScript lessons",
      date: "2024-02-05",
      xp: 500,
      icon: "🏆",
      type: "achievement"
    },
    {
      id: 2,
      title: "Battle Streak",
      description: "Won 5 battles in a row",
      date: "2024-02-03",
      xp: 300,
      icon: "⚔️",
      type: "achievement"
    },
    {
      id: 3,
      title: "Level Up!",
      description: "Reached Level 12",
      date: "2024-02-01",
      xp: 200,
      icon: "⭐",
      type: "level"
    },
    {
      id: 4,
      title: "Rank Promotion",
      description: "Promoted to Genin rank",
      date: "2024-01-28",
      xp: 1000,
      icon: "🥷",
      type: "rank"
    }
  ])

  const currentData = progressData[selectedPeriod]
  const maxXp = Math.max(...weeklyActivity.map(day => day.xp))

  return (
    <div className="space-y-6">
      {/* Period Selection */}
      <Card className="ninja-card">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2">
            {periods.map((period) => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedPeriod === period.id
                    ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {period.name}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="ninja-card">
          <CardContent className="p-4 text-center">
            <TrendingUp className="text-orange-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-orange-400">{currentData.xpGained}</div>
            <div className="text-white/60 text-sm">XP Gained</div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-4 text-center">
            <Code className="text-blue-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-blue-400">{currentData.lessonsCompleted}</div>
            <div className="text-white/60 text-sm">Lessons</div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-4 text-center">
            <Trophy className="text-green-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-green-400">{currentData.battlesWon}</div>
            <div className="text-white/60 text-sm">Battles Won</div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-4 text-center">
            <Clock className="text-purple-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-purple-400">{currentData.timeSpent.split(' ')[0]}</div>
            <div className="text-white/60 text-sm">Hours</div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-4 text-center">
            <Flame className="text-yellow-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-yellow-400">{currentData.streak}</div>
            <div className="text-white/60 text-sm">Day Streak</div>
          </CardContent>
        </Card>

        <Card className="ninja-card">
          <CardContent className="p-4 text-center">
            <Award className="text-pink-400 mx-auto mb-2" size={24} />
            <div className="text-2xl font-bold text-pink-400">{currentData.achievements}</div>
            <div className="text-white/60 text-sm">Achievements</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity Chart */}
        <Card className="ninja-card">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BarChart3 className="text-orange-400" />
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyActivity.map((day, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 text-white/80 text-sm font-medium">{day.day}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="text-orange-400 font-semibold text-sm">{day.xp} XP</div>
                      <div className="text-white/60 text-xs">
                        {day.lessons}L • {day.battles}B
                      </div>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-yellow-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(day.xp / maxXp) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skill Progress */}
        <Card className="ninja-card">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="text-orange-400" />
              Skill Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {skillProgress.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${skill.color}`}></div>
                      <span className="text-white font-medium">{skill.skill}</span>
                      <Badge variant="outline" className="text-xs border-white/20 text-white/80">
                        Level {skill.level}
                      </Badge>
                    </div>
                    <span className="text-white/60 text-sm">
                      {skill.xp}/{skill.maxXp}
                    </span>
                  </div>
                  <Progress value={(skill.xp / skill.maxXp) * 100} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Milestones */}
      <Card className="ninja-card">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Star className="text-orange-400" />
            Recent Milestones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentMilestones.map((milestone) => (
              <div key={milestone.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg">
                <div className="text-2xl">{milestone.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-semibold">{milestone.title}</h3>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        milestone.type === 'achievement' ? 'border-yellow-400 text-yellow-400' :
                        milestone.type === 'level' ? 'border-blue-400 text-blue-400' :
                        'border-purple-400 text-purple-400'
                      }`}
                    >
                      {milestone.type}
                    </Badge>
                  </div>
                  <p className="text-white/70 text-sm">{milestone.description}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-orange-400 font-semibold text-sm">+{milestone.xp} XP</span>
                    <span className="text-white/60 text-xs">{milestone.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Progress Insights */}
      <Card className="ninja-card">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="text-orange-400" />
            Progress Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-white font-semibold">Strengths</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-green-400">
                  <Trophy size={16} />
                  <span className="text-sm">High battle win rate (62%)</span>
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <Flame size={16} />
                  <span className="text-sm">Consistent daily practice</span>
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <Code size={16} />
                  <span className="text-sm">Strong in JavaScript fundamentals</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-white font-semibold">Areas for Improvement</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-orange-400">
                  <Target size={16} />
                  <span className="text-sm">Focus on algorithm challenges</span>
                </div>
                <div className="flex items-center gap-2 text-orange-400">
                  <Clock size={16} />
                  <span className="text-sm">Increase daily practice time</span>
                </div>
                <div className="flex items-center gap-2 text-orange-400">
                  <Award size={16} />
                  <span className="text-sm">Complete more advanced lessons</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ProgressTracker

