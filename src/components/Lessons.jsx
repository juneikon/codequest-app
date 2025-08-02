import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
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
  
  const categories = [
    { id: 'all', name: 'All Lessons', icon: BookOpen },
    { id: 'javascript', name: 'JavaScript', icon: Code },
    { id: 'react', name: 'React', icon: Zap },
    { id: 'algorithms', name: 'Algorithms', icon: Target }
  ]

  const [lessons] = useState([
    {
      id: 1,
      title: "JavaScript Basics: Variables and Functions",
      description: "Learn the fundamentals of JavaScript programming",
      category: 'javascript',
      difficulty: 'Academy Student',
      duration: '30 min',
      xpReward: 100,
      status: 'completed',
      progress: 100,
      locked: false
    },
    {
      id: 2,
      title: "DOM Manipulation Mastery",
      description: "Master the art of manipulating HTML elements",
      category: 'javascript',
      difficulty: 'Genin',
      duration: '45 min',
      xpReward: 150,
      status: 'in-progress',
      progress: 60,
      locked: false
    },
    {
      id: 3,
      title: "React Components and Props",
      description: "Build your first React components",
      category: 'react',
      difficulty: 'Genin',
      duration: '60 min',
      xpReward: 200,
      status: 'available',
      progress: 0,
      locked: false
    },
    {
      id: 4,
      title: "State Management with Hooks",
      description: "Learn useState and useEffect hooks",
      category: 'react',
      difficulty: 'Chunin',
      duration: '75 min',
      xpReward: 250,
      status: 'available',
      progress: 0,
      locked: false
    },
    {
      id: 5,
      title: "Advanced React Patterns",
      description: "Master advanced React development patterns",
      category: 'react',
      difficulty: 'Jonin',
      duration: '90 min',
      xpReward: 350,
      status: 'locked',
      progress: 0,
      locked: true
    },
    {
      id: 6,
      title: "Sorting Algorithms",
      description: "Implement and understand sorting algorithms",
      category: 'algorithms',
      difficulty: 'Chunin',
      duration: '120 min',
      xpReward: 300,
      status: 'available',
      progress: 0,
      locked: false
    },
    {
      id: 7,
      title: "Binary Search Trees",
      description: "Master tree data structures",
      category: 'algorithms',
      difficulty: 'Jonin',
      duration: '150 min',
      xpReward: 400,
      status: 'locked',
      progress: 0,
      locked: true
    },
    {
      id: 8,
      title: "Dynamic Programming",
      description: "Solve complex problems with DP",
      category: 'algorithms',
      difficulty: 'Anbu',
      duration: '180 min',
      xpReward: 500,
      status: 'locked',
      progress: 0,
      locked: true
    }
  ])

  const filteredLessons = selectedCategory === 'all' 
    ? lessons 
    : lessons.filter(lesson => lesson.category === selectedCategory)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Academy Student': return 'border-gray-400 text-gray-400'
      case 'Genin': return 'border-green-400 text-green-400'
      case 'Chunin': return 'border-blue-400 text-blue-400'
      case 'Jonin': return 'border-purple-400 text-purple-400'
      case 'Anbu': return 'border-red-400 text-red-400'
      case 'Hokage': return 'border-yellow-400 text-yellow-400'
      default: return 'border-gray-400 text-gray-400'
    }
  }

  const getStatusIcon = (status, progress) => {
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          <span className="text-orange-400">Ninja</span> Training Lessons
        </h1>
        <p className="text-white/80 text-lg">Master your coding skills through structured quests</p>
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

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => (
          <Card 
            key={lesson.id} 
            className={`ninja-card transition-all duration-300 hover:scale-105 ${
              lesson.locked ? 'opacity-60' : 'hover:shadow-2xl'
            }`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-white text-lg mb-2">
                    {lesson.title}
                  </CardTitle>
                  <p className="text-white/70 text-sm">
                    {lesson.description}
                  </p>
                </div>
                <div className="ml-2">
                  {getStatusIcon(lesson.status, lesson.progress)}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Progress Bar (for in-progress lessons) */}
              {lesson.status === 'in-progress' && (
                <div className="space-y-2">
                  <Progress value={lesson.progress} className="h-2" />
                  <p className="text-white/60 text-xs">{lesson.progress}% complete</p>
                </div>
              )}

              {/* Lesson Details */}
              <div className="flex items-center justify-between text-sm">
                <Badge 
                  variant="outline" 
                  className={getDifficultyColor(lesson.difficulty)}
                >
                  {lesson.difficulty}
                </Badge>
                <span className="text-white/60">{lesson.duration}</span>
              </div>

              {/* XP Reward */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-orange-400">
                  <Star size={16} />
                  <span className="font-semibold">+{lesson.xpReward} XP</span>
                </div>
                <div className="text-white/60 text-sm capitalize">
                  {lesson.category}
                </div>
              </div>

              {/* Action Button */}
              <Button
                className={`w-full ${
                  lesson.locked
                    ? 'bg-gray-600 hover:bg-gray-600 cursor-not-allowed'
                    : lesson.status === 'completed'
                    ? 'bg-green-600 hover:bg-green-700'
                    : lesson.status === 'in-progress'
                    ? 'ninja-button'
                    : 'ninja-button'
                }`}
                disabled={lesson.locked}
              >
                {lesson.locked ? (
                  <>
                    <Lock size={16} className="mr-2" />
                    Locked
                  </>
                ) : lesson.status === 'completed' ? (
                  <>
                    <CheckCircle size={16} className="mr-2" />
                    Review
                  </>
                ) : lesson.status === 'in-progress' ? (
                  <>
                    <Play size={16} className="mr-2" />
                    Continue
                  </>
                ) : (
                  <>
                    <BookOpen size={16} className="mr-2" />
                    Start Quest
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
              <span>Overall Progress</span>
              <span>3 of 8 lessons completed</span>
            </div>
            <Progress value={37.5} className="h-3" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-400">3</div>
                <div className="text-white/60 text-sm">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-400">1</div>
                <div className="text-white/60 text-sm">In Progress</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">4</div>
                <div className="text-white/60 text-sm">Available</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-400">3</div>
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

