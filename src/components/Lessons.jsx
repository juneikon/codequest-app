import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { apiClient } from '@/lib/apiClient'
import { 
  BookOpen, 
  Play, 
  Lock, 
  CheckCircle, 
  Star,
  Code,
  Zap,
  Target
} from 'lucide-react'

const Lessons = ({ user }) => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [missions, setMissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [completingId, setCompletingId] = useState(null)

  const categories = [
    { id: 'all', name: 'All Missions', icon: BookOpen },
    { id: 'Academy Student', name: 'Academy Student', icon: Code },
    { id: 'Genin', name: 'Genin', icon: Zap },
    { id: 'Chunin', name: 'Chunin', icon: Target },
    { id: 'ANBU Black Ops', name: 'ANBU', icon: Target },
    { id: 'Sannin', name: 'Sannin', icon: Target },
    { id: 'Elite', name: 'Elite', icon: Target },
  ]

  useEffect(() => {
    let mounted = true
    const loadMissions = async () => {
      try {
        setLoading(true)
        const res = await apiClient.get('/missions')
        if (!mounted) return
        setMissions(res.missions || [])
      } catch (err) {
        if (!mounted) return
        setError(err.message || 'Failed to load missions')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    loadMissions()
    return () => {
      mounted = false
    }
  }, [])

  const filteredLessons = selectedCategory === 'all' 
    ? missions 
    : missions.filter(m => m.rankRequired === selectedCategory)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Academy Student': return 'border-gray-400 text-gray-400'
      case 'Genin': return 'border-green-400 text-green-400'
      case 'Chunin': return 'border-blue-400 text-blue-400'
      case 'ANBU Black Ops': return 'border-red-400 text-red-400'
      case 'Sannin': return 'border-yellow-400 text-yellow-400'
      case 'Elite': return 'border-purple-400 text-purple-400'
      default: return 'border-gray-400 text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-400" size={20} />
      case 'in-progress':
        return <Play className="text-orange-400" size={20} />
      case 'locked':
        return <Lock className="text-gray-400" size={20} />
      default:
        return <BookOpen className="text-blue-400" size={20} />
    }
  }

  const handleComplete = async (missionId) => {
    try {
      setCompletingId(missionId)
      setError('')
      await apiClient.post(`/missions/${missionId}/complete`, {})
      setMissions(prev =>
        prev.map(m =>
          m.id === missionId
            ? { ...m, status: 'completed', progressPercent: 100 }
            : m
        )
      )
    } catch (err) {
      setError(err.message || 'Failed to complete mission')
    } finally {
      setCompletingId(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          <span className="text-orange-400">Mission</span> Terminal
        </h1>
        <p className="text-white/80 text-lg">Each mission unlocks new CS powers for your rank.</p>
      </div>

      {/* Category Filter */}
      <Card className="ninja-card">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  className={`flex items-center gap-2 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                      : 'border-white/20 text-white/80 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <Icon size={16} />
                  {category.name}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Error / loading */}
      {error && (
        <Card className="ninja-card border-red-500/40 mb-4">
          <CardContent className="p-4">
            <p className="text-sm text-red-300">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && filteredLessons.length === 0 && (
          <div className="col-span-full text-center text-white/70">
            Loading missions from the CodeQuest world...
          </div>
        )}
        {!loading && filteredLessons.length === 0 && (
          <div className="col-span-full text-center text-white/70">
            No missions found for this rank filter yet.
          </div>
        )}
        {filteredLessons.map((mission) => (
          <Card 
            key={mission.id} 
            className={`ninja-card transition-all duration-300 hover:scale-105 ${
              mission.status === 'locked' ? 'opacity-60' : 'hover:shadow-2xl'
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg mb-2">
                    {mission.title}
                  </CardTitle>
                  <p className="text-white/70 text-sm">
                    {mission.shortDescription}
                  </p>
                </div>
                <div className="ml-2">
                  {getStatusIcon(mission.status)}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Progress Bar (for in-progress lessons) */}
              {mission.status === 'in-progress' && (
                <div className="space-y-2">
                  <Progress value={mission.progressPercent} className="h-2" />
                  <p className="text-white/60 text-xs">{mission.progressPercent}% complete</p>
                </div>
              )}

              {/* Lesson Details */}
              <div className="flex items-center justify-between text-sm">
                <Badge 
                  variant="outline" 
                  className={getDifficultyColor(mission.rankRequired)}
                >
                  {mission.rankRequired}
                </Badge>
                <span className="text-white/60">
                  {mission.estimatedDurationMinutes} min • {mission.missionType}
                </span>
              </div>

              {/* XP Reward */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-orange-400">
                  <Star size={16} />
                  <span className="font-semibold">+{mission.baseXpReward} Points</span>
                </div>
                <div className="text-white/60 text-sm capitalize">
                  {mission.csGroup}
                </div>
              </div>

              {/* Action Button */}
              <Button
                className={`w-full ${
                  mission.status === 'locked'
                    ? 'bg-gray-600 hover:bg-gray-600 cursor-not-allowed'
                    : mission.status === 'completed'
                    ? 'bg-green-600 hover:bg-green-700'
                    : mission.status === 'in-progress'
                    ? 'ninja-button'
                    : 'ninja-button'
                }`}
                disabled={mission.status === 'locked' || completingId === mission.id}
                onClick={() => mission.status === 'completed' ? null : handleComplete(mission.id)}
              >
                {mission.status === 'locked' ? (
                  <>
                    <Lock size={16} className="mr-2" />
                    Locked
                  </>
                ) : mission.status === 'completed' ? (
                  <>
                    <CheckCircle size={16} className="mr-2" />
                    Completed
                  </>
                ) : mission.status === 'in-progress' ? (
                  <>
                    <Play size={16} className="mr-2" />
                    Continue
                  </>
                ) : completingId === mission.id ? (
                  <>
                    <Play size={16} className="mr-2 animate-spin" />
                    Completing...
                  </>
                ) : (
                  <>
                    <BookOpen size={16} className="mr-2" />
                    Start Mission
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Learning Path Progress */}
      <Card className="ninja-card">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="text-orange-400" />
            Your Learning Path
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-white/80">
              <span>Overall Mission Progress</span>
              <span>
                {missions.filter(m => m.status === 'completed').length} of {missions.length} missions completed
              </span>
            </div>
            <Progress
              value={
                missions.length
                  ? (missions.filter(m => m.status === 'completed').length / missions.length) * 100
                  : 0
              }
              className="h-3"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-400">
                  {missions.filter(m => m.status === 'completed').length}
                </div>
                <div className="text-white/60 text-sm">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-400">
                  {missions.filter(m => m.status === 'in-progress').length}
                </div>
                <div className="text-white/60 text-sm">In Progress</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">
                  {missions.filter(m => m.status === 'available').length}
                </div>
                <div className="text-white/60 text-sm">Available</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-400">
                  {missions.filter(m => m.status === 'locked').length}
                </div>
                <div className="text-white/60 text-sm">Locked</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Lessons

