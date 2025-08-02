import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Play, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Code,
  Lightbulb,
  Target,
  Star
} from 'lucide-react'

const LessonDetail = ({ lesson, onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [userCode, setUserCode] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [testResults, setTestResults] = useState(null)

  const lessonSteps = [
    {
      id: 1,
      title: "Introduction to Variables",
      content: `
# JavaScript Variables

In JavaScript, variables are containers for storing data values. You can create variables using \`let\`, \`const\`, or \`var\`.

## Example:
\`\`\`javascript
let name = "Ninja Coder";
const age = 25;
var village = "Hidden Leaf";
\`\`\`

Variables allow you to store and manipulate data throughout your program, just like a ninja stores tools in their pouch!
      `,
      task: "Create a variable called 'ninjaName' and assign it your name as a string.",
      hint: "Use the 'let' keyword followed by the variable name, an equals sign, and your name in quotes.",
      solution: `let ninjaName = "Your Name";`,
      tests: [
        { input: "", expected: "variable declaration with let", description: "Should declare a variable with let" }
      ]
    },
    {
      id: 2,
      title: "Working with Functions",
      content: `
# JavaScript Functions

Functions are reusable blocks of code that perform specific tasks. Think of them as ninja techniques - once you learn them, you can use them whenever needed!

## Example:
\`\`\`javascript
function greetNinja(name) {
  return "Hello, " + name + "! Ready for your mission?";
}

// Call the function
let greeting = greetNinja("Naruto");
console.log(greeting);
\`\`\`
      `,
      task: "Create a function called 'calculateXP' that takes two parameters (baseXP and bonus) and returns their sum.",
      hint: "Use the 'function' keyword, give it a name, add parameters in parentheses, and return the sum.",
      solution: `function calculateXP(baseXP, bonus) {
  return baseXP + bonus;
}`,
      tests: [
        { input: "calculateXP(100, 50)", expected: "150", description: "Should return 150 for inputs 100 and 50" }
      ]
    },
    {
      id: 3,
      title: "Practice Challenge",
      content: `
# Ninja Challenge: XP Calculator

Now it's time to combine what you've learned! Create a complete XP calculation system for our ninja academy.

Your mission:
1. Create variables for base XP and bonus XP
2. Create a function to calculate total XP
3. Display the result with a congratulatory message
      `,
      task: "Build a complete XP calculator using variables and functions.",
      hint: "Combine the concepts from the previous steps - declare variables, create a function, and call it with your variables.",
      solution: `let baseXP = 200;
let bonusXP = 75;

function calculateTotalXP(base, bonus) {
  return base + bonus;
}

let totalXP = calculateTotalXP(baseXP, bonusXP);
console.log("Congratulations! You earned " + totalXP + " XP!");`,
      tests: [
        { input: "", expected: "complete XP system", description: "Should implement a complete XP calculation system" }
      ]
    }
  ]

  const currentLessonStep = lessonSteps[currentStep]

  const runCode = () => {
    // Simulate code execution and testing
    const isCorrect = userCode.toLowerCase().includes('let') || 
                     userCode.toLowerCase().includes('function') ||
                     userCode.toLowerCase().includes('const')
    
    setTestResults({
      passed: isCorrect,
      message: isCorrect 
        ? "Great job! Your code works perfectly!" 
        : "Keep trying! Check the hint if you need help.",
      xpEarned: isCorrect ? 50 : 0
    })
  }

  const nextStep = () => {
    if (currentStep < lessonSteps.length - 1) {
      setCurrentStep(currentStep + 1)
      setUserCode('')
      setTestResults(null)
      setShowHint(false)
    } else {
      // Lesson completed
      onComplete && onComplete()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setUserCode('')
      setTestResults(null)
      setShowHint(false)
    }
  }

  const progress = ((currentStep + 1) / lessonSteps.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-orange-900 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={onBack}
            className="border-white/20 text-white/80 hover:bg-white/10"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Lessons
          </Button>
          <Badge className="rank-badge">
            Step {currentStep + 1} of {lessonSteps.length}
          </Badge>
        </div>

        {/* Progress */}
        <Card className="ninja-card">
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="flex justify-between text-white/80">
                <span>{lesson?.title || "JavaScript Fundamentals"}</span>
                <span>{Math.round(progress)}% complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lesson Content */}
          <Card className="ninja-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="text-orange-400" />
                {currentLessonStep.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="prose prose-invert max-w-none">
                <div 
                  className="text-white/90 whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: currentLessonStep.content.replace(/`([^`]+)`/g, '<code class="bg-white/10 px-1 rounded">$1</code>') }}
                />
              </div>
              
              <div className="p-4 bg-orange-500/20 rounded-lg border border-orange-500/30">
                <h4 className="text-orange-400 font-semibold mb-2 flex items-center gap-2">
                  <Target size={16} />
                  Your Mission:
                </h4>
                <p className="text-white/90">{currentLessonStep.task}</p>
              </div>

              {showHint && (
                <div className="p-4 bg-blue-500/20 rounded-lg border border-blue-500/30">
                  <h4 className="text-blue-400 font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb size={16} />
                    Hint:
                  </h4>
                  <p className="text-white/90">{currentLessonStep.hint}</p>
                </div>
              )}

              <Button
                variant="outline"
                onClick={() => setShowHint(!showHint)}
                className="border-white/20 text-white/80 hover:bg-white/10"
              >
                <Lightbulb size={16} className="mr-2" />
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </Button>
            </CardContent>
          </Card>

          {/* Code Editor */}
          <Card className="ninja-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Code className="text-green-400" />
                Code Editor
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                placeholder="// Write your JavaScript code here..."
                className="code-editor w-full h-64 p-4 text-green-400 bg-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500"
                spellCheck={false}
              />
              
              <div className="flex gap-2">
                <Button 
                  onClick={runCode}
                  className="ninja-button flex-1"
                >
                  <Play size={16} className="mr-2" />
                  Run Code
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setUserCode(currentLessonStep.solution)}
                  className="border-white/20 text-white/80 hover:bg-white/10"
                >
                  Show Solution
                </Button>
              </div>

              {testResults && (
                <div className={`p-4 rounded-lg border ${
                  testResults.passed 
                    ? 'bg-green-500/20 border-green-500/30' 
                    : 'bg-red-500/20 border-red-500/30'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    {testResults.passed ? (
                      <CheckCircle className="text-green-400" size={20} />
                    ) : (
                      <Target className="text-red-400" size={20} />
                    )}
                    <span className={`font-semibold ${
                      testResults.passed ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {testResults.passed ? 'Success!' : 'Keep Trying!'}
                    </span>
                  </div>
                  <p className="text-white/90">{testResults.message}</p>
                  {testResults.xpEarned > 0 && (
                    <div className="flex items-center gap-1 mt-2 text-orange-400">
                      <Star size={16} />
                      <span className="font-semibold">+{testResults.xpEarned} XP</span>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="border-white/20 text-white/80 hover:bg-white/10 disabled:opacity-50"
          >
            <ArrowLeft size={16} className="mr-2" />
            Previous
          </Button>
          
          <Button
            onClick={nextStep}
            disabled={!testResults?.passed}
            className="ninja-button disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentStep === lessonSteps.length - 1 ? 'Complete Lesson' : 'Next Step'}
            <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default LessonDetail

