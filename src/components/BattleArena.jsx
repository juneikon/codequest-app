import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Swords, 
  Clock, 
  Trophy, 
  Zap,
  Code,
  Play,
  User,
  Crown,
  Target
} from 'lucide-react'

const BattleArena = ({ battle, user, onExit }) => {
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const [userCode, setUserCode] = useState('')
  const [opponentCode, setOpponentCode] = useState('')
  const [userScore, setUserScore] = useState(0)
  const [opponentScore, setOpponentScore] = useState(0)
  const [battlePhase, setBattlePhase] = useState('waiting') // waiting, active, finished
  const [currentChallenge, setCurrentChallenge] = useState(0)

  const challenges = [
    {
      id: 1,
      title: "Array Manipulation",
      description: "Create a function that returns the sum of all even numbers in an array",
      testCases: [
        { input: "[1, 2, 3, 4, 5, 6]", expected: "12" },
        { input: "[2, 4, 6, 8]", expected: "20" },
        { input: "[1, 3, 5]", expected: "0" }
      ],
      points: 100
    },
    {
      id: 2,
      title: "String Reversal",
      description: "Write a function that reverses a string without using built-in reverse methods",
      testCases: [
        { input: "'hello'", expected: "'olleh'" },
        { input: "'ninja'", expected: "'ajnin'" },
        { input: "'code'", expected: "'edoc'" }
      ],
      points: 150
    },
    {
      id: 3,
      title: "Fibonacci Sequence",
      description: "Generate the nth Fibonacci number using recursion or iteration",
      testCases: [
        { input: "5", expected: "5" },
        { input: "8", expected: "21" },
        { input: "10", expected: "55" }
      ],
      points: 200
    }
  ]

  const [opponent] = useState({
    name: "Shadow Clone",
    rank: "Chunin",
    avatar: "🥷",
    level: 15
  })

  useEffect(() => {
    let timer
    if (battlePhase === 'active' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setBattlePhase('finished')
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [battlePhase, timeLeft])

  useEffect(() => {
    // Simulate opponent coding
    if (battlePhase === 'active') {
      const opponentTimer = setInterval(() => {
        setOpponentScore(prev => prev + Math.floor(Math.random() * 20))
        // Simulate opponent typing
        const randomCode = [
          'function solve() {',
          '  let result = 0;',
          '  for (let i = 0; i < arr.length; i++) {',
          '    if (arr[i] % 2 === 0) {',
          '      result += arr[i];',
          '    }',
          '  }',
          '  return result;',
          '}'
        ]
        setOpponentCode(randomCode.slice(0, Math.floor(Math.random() * randomCode.length)).join('\n'))
      }, 2000)
      
      return () => clearInterval(opponentTimer)
    }
  }, [battlePhase])

  const startBattle = () => {
    setBattlePhase('active')
    setTimeLeft(300)
  }

  const submitCode = () => {
    // Simulate code evaluation
    const codeQuality = userCode.length > 50 ? Math.floor(Math.random() * 100) + 150 : Math.floor(Math.random() * 50)
    setUserScore(prev => prev + codeQuality)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const currentChallengeData = challenges[currentChallenge]

  return (
    <div className="min-h-screen battle-arena p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Battle Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={onExit}
            className="border-white/20 text-white/80 hover:bg-white/10"
          >
            Exit Battle
          </Button>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">
              <span className="text-orange-400">Battle</span> Arena
            </h1>
            <Badge className="rank-badge">
              {battle?.title || "JavaScript Fundamentals Showdown"}
            </Badge>
          </div>

          <div className="flex items-center gap-2 text-white">
            <Clock className="text-orange-400" size={20} />
            <span className="text-xl font-mono">{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Battle Status */}
        <Card className="ninja-card">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* User Stats */}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-white font-semibold">{user.name}</h3>
                <Badge className="rank-badge mb-2">{user.rank}</Badge>
                <div className="text-2xl font-bold text-green-400">{userScore}</div>
                <div className="text-white/60 text-sm">Score</div>
              </div>

              {/* VS */}
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <Swords className="text-orange-400 mx-auto mb-2" size={32} />
                  <div className="text-white font-bold text-xl">VS</div>
                  <div className="text-white/60 text-sm mt-2">
                    Challenge {currentChallenge + 1} of {challenges.length}
                  </div>
                </div>
              </div>

              {/* Opponent Stats */}
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                  <span className="text-2xl">{opponent.avatar}</span>
                </div>
                <h3 className="text-white font-semibold">{opponent.name}</h3>
                <Badge className="rank-badge mb-2">{opponent.rank}</Badge>
                <div className="text-2xl font-bold text-blue-400">{opponentScore}</div>
                <div className="text-white/60 text-sm">Score</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {battlePhase === 'waiting' && (
          <Card className="ninja-card">
            <CardContent className="p-8 text-center">
              <Trophy className="text-yellow-400 mx-auto mb-4" size={48} />
              <h2 className="text-2xl font-bold text-white mb-4">Battle Ready!</h2>
              <p className="text-white/80 mb-6">
                You're about to face {opponent.name} in a coding battle. 
                Complete challenges faster and more accurately to win!
              </p>
              <Button onClick={startBattle} className="ninja-button text-lg px-8 py-3">
                <Zap className="mr-2" size={20} />
                Start Battle!
              </Button>
            </CardContent>
          </Card>
        )}

        {battlePhase === 'active' && (
          <>
            {/* Current Challenge */}
            <Card className="ninja-card">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="text-orange-400" />
                  {currentChallengeData.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-white/90">{currentChallengeData.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentChallengeData.testCases.map((testCase, index) => (
                    <div key={index} className="p-3 bg-white/5 rounded-lg">
                      <div className="text-white/60 text-sm">Test Case {index + 1}</div>
                      <div className="text-white font-mono text-sm">
                        Input: {testCase.input}
                      </div>
                      <div className="text-green-400 font-mono text-sm">
                        Expected: {testCase.expected}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                    +{currentChallengeData.points} points
                  </Badge>
                  <div className="text-white/60 text-sm">
                    Time remaining: {formatTime(timeLeft)}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Code Editors */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* User Editor */}
              <Card className="ninja-card">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="text-green-400" />
                    Your Code
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <textarea
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    placeholder="// Write your solution here..."
                    className="code-editor w-full h-64 p-4 text-green-400 bg-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                    spellCheck={false}
                  />
                  
                  <div className="flex gap-2">
                    <Button onClick={submitCode} className="ninja-button flex-1">
                      <Play size={16} className="mr-2" />
                      Submit Solution
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Opponent Editor (Read-only) */}
              <Card className="ninja-card">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Crown className="text-purple-400" />
                    {opponent.name}'s Code
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <textarea
                    value={opponentCode}
                    readOnly
                    className="code-editor w-full h-64 p-4 text-purple-400 bg-gray-900 resize-none opacity-80"
                    spellCheck={false}
                  />
                  <div className="mt-4 text-center">
                    <div className="text-purple-400 font-semibold">
                      {opponent.name} is coding...
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {battlePhase === 'finished' && (
          <Card className="ninja-card">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                {userScore > opponentScore ? (
                  <>
                    <Trophy className="text-yellow-400 mx-auto mb-4" size={64} />
                    <h2 className="text-3xl font-bold text-green-400 mb-2">Victory!</h2>
                    <p className="text-white/80">
                      Congratulations! You defeated {opponent.name} with a score of {userScore} vs {opponentScore}
                    </p>
                  </>
                ) : (
                  <>
                    <Swords className="text-red-400 mx-auto mb-4" size={64} />
                    <h2 className="text-3xl font-bold text-red-400 mb-2">Defeat</h2>
                    <p className="text-white/80">
                      {opponent.name} won this battle with a score of {opponentScore} vs {userScore}. Keep training!
                    </p>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-orange-400">
                    +{userScore > opponentScore ? 200 : 50}
                  </div>
                  <div className="text-white/60 text-sm">XP Earned</div>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">{userScore}</div>
                  <div className="text-white/60 text-sm">Your Score</div>
                </div>
                <div className="p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">{opponentScore}</div>
                  <div className="text-white/60 text-sm">Opponent Score</div>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <Button onClick={onExit} className="ninja-button">
                  Return to Arena
                </Button>
                <Button 
                  onClick={() => window.location.reload()} 
                  variant="outline"
                  className="border-white/20 text-white/80 hover:bg-white/10"
                >
                  Battle Again
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default BattleArena

