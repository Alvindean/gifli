"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Star, 
  Trophy,
  Zap,
  Target,
  RotateCcw,
  Play,
  Pause,
  Award,
  TrendingUp,
  Lightbulb
} from 'lucide-react'

interface QuizData {
  id: string
  title: string
  description: string
  category: 'personality' | 'preferences' | 'trends' | 'knowledge'
  difficulty: 'Easy' | 'Medium' | 'Hard'
  timeLimit: number // in seconds
  questions: Question[]
  rewards: QuizReward
}

interface Question {
  id: string
  text: string
  type: 'multiple-choice' | 'true-false' | 'rating'
  options?: string[]
  correctAnswer?: string | number
  explanation?: string
  points: number
}

interface QuizReward {
  giftCoins: number
  experience: number
  badge?: string
  insights?: string[]
}

interface QuizResult {
  score: number
  totalQuestions: number
  correctAnswers: number
  timeSpent: number
  accuracy: number
  insights: string[]
  personalityType?: string
}

interface AIQuizProps {
  quizId?: string
  onQuizComplete?: (result: QuizResult) => void
}

const mockQuizData: QuizData = {
  id: 'personality-quiz-1',
  title: 'Gift Personality Discovery',
  description: 'Discover your unique gift-giving personality and unlock personalized recommendations',
  category: 'personality',
  difficulty: 'Medium',
  timeLimit: 300, // 5 minutes
  questions: [
    {
      id: '1',
      text: 'When choosing a gift, what matters most to you?',
      type: 'multiple-choice',
      options: [
        'The practical value it provides',
        'The emotional connection it creates',
        'How unique and creative it is',
        'The quality and craftsmanship'
      ],
      correctAnswer: 1, // For personality quiz, there's no "correct" answer
      points: 10
    },
    {
      id: '2',
      text: 'You prefer to give gifts that are:',
      type: 'multiple-choice',
      options: [
        'Carefully planned weeks in advance',
        'Spontaneous and in-the-moment',
        'Based on current trends',
        'Timeless and classic'
      ],
      points: 10
    },
    {
      id: '3',
      text: 'True or False: You enjoy giving experiences more than physical items.',
      type: 'true-false',
      options: ['True', 'False'],
      points: 10
    },
    {
      id: '4',
      text: 'How important is the presentation/wrapping of a gift?',
      type: 'rating',
      points: 10
    },
    {
      id: '5',
      text: 'Which gift category excites you most to explore?',
      type: 'multiple-choice',
      options: [
        'Tech and gadgets',
        'Fashion and accessories',
        'Home and lifestyle',
        'Books and learning',
        'Art and creativity'
      ],
      points: 10
    }
  ],
  rewards: {
    giftCoins: 200,
    experience: 50,
    badge: 'Gift Personality Expert',
    insights: [
      'You have a thoughtful gift-giving style',
      'You value emotional connections in gifts',
      'You prefer quality over quantity'
    ]
  }
}

export function AIQuiz({ quizId, onQuizComplete }: AIQuizProps) {
  const [quizData, setQuizData] = useState<QuizData>(mockQuizData)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(string | number)[]>([])
  const [timeRemaining, setTimeRemaining] = useState(300)
  const [quizState, setQuizState] = useState<'ready' | 'active' | 'paused' | 'completed'>('ready')
  const [showResult, setShowResult] = useState(false)
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null)
  const [ratingValue, setRatingValue] = useState(5)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (quizState === 'active' && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleQuizComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [quizState, timeRemaining])

  const startQuiz = () => {
    setQuizState('active')
    setCurrentQuestion(0)
    setAnswers([])
    setTimeRemaining(quizData.timeLimit)
    setSelectedAnswer(null)
  }

  const pauseQuiz = () => {
    setQuizState('paused')
  }

  const resumeQuiz = () => {
    setQuizState('active')
  }

  const handleAnswerSelect = (answer: string | number) => {
    setSelectedAnswer(answer)
  }

  const handleNextQuestion = () => {
    if (selectedAnswer === null && quizData.questions[currentQuestion].type !== 'rating') return
    
    const answer = quizData.questions[currentQuestion].type === 'rating' ? ratingValue : selectedAnswer
    const newAnswers = [...answers, answer!]
    setAnswers(newAnswers)
    setSelectedAnswer(null)
    setRatingValue(5)

    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      handleQuizComplete(newAnswers)
    }
  }

  const handleQuizComplete = (finalAnswers?: (string | number)[]) => {
    const answersToUse = finalAnswers || answers
    const timeSpent = quizData.timeLimit - timeRemaining
    
    // Calculate results (simplified for demo)
    const correctAnswers = answersToUse.length // For personality quiz, all answers are "correct"
    const score = correctAnswers * 10
    const accuracy = (correctAnswers / quizData.questions.length) * 100
    
    const result: QuizResult = {
      score,
      totalQuestions: quizData.questions.length,
      correctAnswers,
      timeSpent,
      accuracy,
      insights: quizData.rewards.insights || [],
      personalityType: 'Thoughtful Giver' // Based on answers analysis
    }

    setQuizResult(result)
    setQuizState('completed')
    setShowResult(true)
    onQuizComplete?.(result)
  }

  const resetQuiz = () => {
    setQuizState('ready')
    setCurrentQuestion(0)
    setAnswers([])
    setTimeRemaining(quizData.timeLimit)
    setShowResult(false)
    setQuizResult(null)
    setSelectedAnswer(null)
    setRatingValue(5)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const currentQ = quizData.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quizData.questions.length) * 100

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Quiz Ready State */}
      {quizState === 'ready' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 bg-purple-100 rounded-full w-fit">
                <Brain className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-2xl">{quizData.title}</CardTitle>
              <CardDescription className="text-base">
                {quizData.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="font-semibold">{quizData.questions.length}</div>
                  <div className="text-sm text-gray-600">Questions</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="font-semibold">{formatTime(quizData.timeLimit)}</div>
                  <div className="text-sm text-gray-600">Time Limit</div>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-2">
                <Badge className="capitalize">{quizData.category}</Badge>
                <Badge variant="outline">{quizData.difficulty}</Badge>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  Rewards
                </h4>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Zap className="h-4 w-4 text-yellow-500" />
                    <span>{quizData.rewards.giftCoins} GiftCoins</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-blue-500" />
                    <span>{quizData.rewards.experience} XP</span>
                  </div>
                  {quizData.rewards.badge && (
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4 text-purple-500" />
                      <span>{quizData.rewards.badge}</span>
                    </div>
                  )}
                </div>
              </div>

              <Button onClick={startQuiz} className="w-full" size="lg">
                <Play className="h-4 w-4 mr-2" />
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Quiz Active State */}
      {(quizState === 'active' || quizState === 'paused') && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Quiz Header */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Clock className={`h-5 w-5 ${
                    timeRemaining < 60 ? 'text-red-500' : 'text-blue-500'
                  }`} />
                  <span className={`font-mono font-bold ${
                    timeRemaining < 60 ? 'text-red-500' : 'text-blue-500'
                  }`}>
                    {formatTime(timeRemaining)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">
                    {currentQuestion + 1} of {quizData.questions.length}
                  </span>
                  {quizState === 'active' ? (
                    <Button variant="outline" size="sm" onClick={pauseQuiz}>
                      <Pause className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" onClick={resumeQuiz}>
                      <Play className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Question Card */}
          {quizState === 'active' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Question {currentQuestion + 1}
                </CardTitle>
                <CardDescription className="text-base">
                  {currentQ.text}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Multiple Choice */}
                {currentQ.type === 'multiple-choice' && (
                  <div className="space-y-2">
                    {currentQ.options?.map((option, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          variant={selectedAnswer === index ? 'default' : 'outline'}
                          className="w-full justify-start text-left h-auto p-4"
                          onClick={() => handleAnswerSelect(index)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${
                              selectedAnswer === index 
                                ? 'bg-primary border-primary' 
                                : 'border-gray-300'
                            }`} />
                            <span>{option}</span>
                          </div>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* True/False */}
                {currentQ.type === 'true-false' && (
                  <div className="grid grid-cols-2 gap-4">
                    {currentQ.options?.map((option, index) => (
                      <Button
                        key={index}
                        variant={selectedAnswer === index ? 'default' : 'outline'}
                        className="h-16"
                        onClick={() => handleAnswerSelect(index)}
                      >
                        {option === 'True' ? (
                          <CheckCircle className="h-6 w-6 mr-2" />
                        ) : (
                          <XCircle className="h-6 w-6 mr-2" />
                        )}
                        {option}
                      </Button>
                    ))}
                  </div>
                )}

                {/* Rating */}
                {currentQ.type === 'rating' && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold mb-2">{ratingValue}/10</div>
                      <div className="text-sm text-gray-600">Rate from 1 (not important) to 10 (very important)</div>
                    </div>
                    <div className="px-4">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={ratingValue}
                        onChange={(e) => setRatingValue(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>1</span>
                        <span>5</span>
                        <span>10</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button 
                  onClick={handleNextQuestion}
                  disabled={selectedAnswer === null && currentQ.type !== 'rating'}
                  className="w-full"
                  size="lg"
                >
                  {currentQuestion === quizData.questions.length - 1 ? 'Complete Quiz' : 'Next Question'}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Paused State */}
          {quizState === 'paused' && (
            <Card>
              <CardContent className="p-8 text-center">
                <Pause className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-semibold mb-2">Quiz Paused</h3>
                <p className="text-gray-600 mb-4">Take your time, your progress is saved</p>
                <Button onClick={resumeQuiz} size="lg">
                  <Play className="h-4 w-4 mr-2" />
                  Resume Quiz
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      )}

      {/* Quiz Results */}
      {showResult && quizResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full w-fit">
                <Trophy className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
              <CardDescription>
                You've discovered your gift personality
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Score Overview */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{quizResult.score}</div>
                  <div className="text-sm text-gray-600">Points Earned</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{Math.round(quizResult.accuracy)}%</div>
                  <div className="text-sm text-gray-600">Completion</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{formatTime(quizResult.timeSpent)}</div>
                  <div className="text-sm text-gray-600">Time Spent</div>
                </div>
              </div>

              <Separator />

              {/* Personality Type */}
              {quizResult.personalityType && (
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-semibold">Your Gift Personality</h3>
                  <Badge className="text-lg px-4 py-2 bg-purple-100 text-purple-800">
                    {quizResult.personalityType}
                  </Badge>
                </div>
              )}

              {/* Insights */}
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  Your Insights
                </h4>
                {quizResult.insights.map((insight, index) => (
                  <div key={index} className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{insight}</span>
                  </div>
                ))}
              </div>

              {/* Rewards */}
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  Rewards Earned
                </h4>
                <div className="flex items-center gap-4">
                  <Badge className="bg-yellow-100 text-yellow-800">
                    <Zap className="h-3 w-3 mr-1" />
                    +{quizData.rewards.giftCoins} GiftCoins
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    <Star className="h-3 w-3 mr-1" />
                    +{quizData.rewards.experience} XP
                  </Badge>
                  {quizData.rewards.badge && (
                    <Badge className="bg-purple-100 text-purple-800">
                      <Award className="h-3 w-3 mr-1" />
                      {quizData.rewards.badge}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={resetQuiz} variant="outline" className="flex-1">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Take Again
                </Button>
                <Button className="flex-1">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Recommendations
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}