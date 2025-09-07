"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  Trophy, 
  Crown, 
  Medal, 
  Star, 
  Zap,
  Users,
  Target,
  Calendar,
  TrendingUp,
  Gift,
  Sparkles,
  Award,
  Timer
} from 'lucide-react'

interface LeagueData {
  currentLeague: League
  userRank: number
  userPoints: number
  leaderboard: LeaderboardEntry[]
  seasonInfo: SeasonInfo
  challenges: Challenge[]
  rewards: LeagueReward[]
}

interface League {
  id: string
  name: string
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Master'
  minPoints: number
  maxPoints: number
  color: string
  icon: string
}

interface LeaderboardEntry {
  id: string
  username: string
  avatar?: string
  points: number
  rank: number
  streak: number
  badge?: string
}

interface SeasonInfo {
  id: string
  name: string
  startDate: string
  endDate: string
  daysRemaining: number
  theme: string
}

interface Challenge {
  id: string
  title: string
  description: string
  points: number
  progress: number
  maxProgress: number
  timeLimit: string
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert'
  completed: boolean
}

interface LeagueReward {
  id: string
  rank: number
  title: string
  description: string
  giftCoins: number
  badge?: string
  exclusive?: boolean
}

interface MysteryLeagueProps {
  userId?: string
  onRankUpdate?: (rank: number) => void
}

const mockLeagueData: LeagueData = {
  currentLeague: {
    id: 'gold',
    name: 'Gold League',
    tier: 'Gold',
    minPoints: 1000,
    maxPoints: 2499,
    color: 'text-yellow-600 bg-yellow-100',
    icon: '🏆'
  },
  userRank: 7,
  userPoints: 1850,
  leaderboard: [
    {
      id: '1',
      username: 'GiftMaster2024',
      avatar: '/avatars/user1.jpg',
      points: 2450,
      rank: 1,
      streak: 25,
      badge: 'Legend'
    },
    {
      id: '2',
      username: 'MysteryHunter',
      points: 2380,
      rank: 2,
      streak: 18,
      badge: 'Expert'
    },
    {
      id: '3',
      username: 'GiftGuru',
      points: 2250,
      rank: 3,
      streak: 15,
      badge: 'Pro'
    },
    {
      id: '4',
      username: 'TrendSpotter',
      points: 2100,
      rank: 4,
      streak: 12
    },
    {
      id: '5',
      username: 'AIWhisperer',
      points: 1980,
      rank: 5,
      streak: 10
    },
    {
      id: '6',
      username: 'GiftNinja',
      points: 1920,
      rank: 6,
      streak: 8
    },
    {
      id: '7',
      username: 'You',
      points: 1850,
      rank: 7,
      streak: 7,
      badge: 'Rising Star'
    }
  ],
  seasonInfo: {
    id: 'winter2024',
    name: 'Winter Wonderland Season',
    startDate: '2024-01-01',
    endDate: '2024-03-31',
    daysRemaining: 45,
    theme: 'Holiday Magic'
  },
  challenges: [
    {
      id: '1',
      title: 'Mystery Mode Master',
      description: 'Complete 5 Mystery Mode discoveries',
      points: 200,
      progress: 3,
      maxProgress: 5,
      timeLimit: '2 days',
      difficulty: 'Medium',
      completed: false
    },
    {
      id: '2',
      title: 'Social Butterfly',
      description: 'Share 10 gifts with friends',
      points: 150,
      progress: 7,
      maxProgress: 10,
      timeLimit: '3 days',
      difficulty: 'Easy',
      completed: false
    },
    {
      id: '3',
      title: 'AI Quiz Champion',
      description: 'Score 90%+ on 3 AI quizzes',
      points: 300,
      progress: 1,
      maxProgress: 3,
      timeLimit: '5 days',
      difficulty: 'Hard',
      completed: false
    }
  ],
  rewards: [
    {
      id: '1',
      rank: 1,
      title: 'Season Champion',
      description: 'Exclusive champion badge + 2000 GiftCoins',
      giftCoins: 2000,
      badge: 'Champion',
      exclusive: true
    },
    {
      id: '2',
      rank: 2,
      title: 'Runner-up',
      description: 'Silver badge + 1500 GiftCoins',
      giftCoins: 1500,
      badge: 'Runner-up'
    },
    {
      id: '3',
      rank: 3,
      title: 'Third Place',
      description: 'Bronze badge + 1000 GiftCoins',
      giftCoins: 1000,
      badge: 'Third Place'
    }
  ]
}

const difficultyColors = {
  Easy: 'bg-green-100 text-green-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  Hard: 'bg-orange-100 text-orange-800',
  Expert: 'bg-red-100 text-red-800'
}

export function MysteryLeague({ userId, onRankUpdate }: MysteryLeagueProps) {
  const [leagueData, setLeagueData] = useState<LeagueData>(mockLeagueData)
  const [selectedTab, setSelectedTab] = useState<'leaderboard' | 'challenges' | 'rewards'>('leaderboard')
  const [showCelebration, setShowCelebration] = useState(false)

  useEffect(() => {
    // Simulate data loading
    const loadLeagueData = async () => {
      setLeagueData(mockLeagueData)
      onRankUpdate?.(mockLeagueData.userRank)
    }

    loadLeagueData()
  }, [userId, onRankUpdate])

  const handleCompleteChallenge = (challengeId: string) => {
    setLeagueData(prev => ({
      ...prev,
      challenges: prev.challenges.map(challenge => 
        challenge.id === challengeId 
          ? { ...challenge, completed: true, progress: challenge.maxProgress }
          : challenge
      ),
      userPoints: prev.userPoints + (prev.challenges.find(c => c.id === challengeId)?.points || 0)
    }))
    setShowCelebration(true)
    setTimeout(() => setShowCelebration(false), 3000)
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-5 w-5 text-yellow-500" />
      case 2: return <Medal className="h-5 w-5 text-gray-400" />
      case 3: return <Award className="h-5 w-5 text-orange-500" />
      default: return <span className="text-sm font-bold">#{rank}</span>
    }
  }

  const pointsToNextLeague = leagueData.currentLeague.maxPoints - leagueData.userPoints
  const leagueProgress = ((leagueData.userPoints - leagueData.currentLeague.minPoints) / 
    (leagueData.currentLeague.maxPoints - leagueData.currentLeague.minPoints)) * 100

  return (
    <div className="space-y-6">
      {/* Celebration Animation */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          >
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="bg-white rounded-lg p-8 text-center max-w-md mx-4"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: 2 }}
                className="inline-block mb-4"
              >
                <Sparkles className="h-16 w-16 text-purple-500" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Challenge Complete!</h3>
              <p className="text-gray-600">You've earned points and climbed the ranks!</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center gap-3"
        >
          <div className="text-4xl">{leagueData.currentLeague.icon}</div>
          <div className="text-left">
            <div className="text-2xl font-bold">{leagueData.currentLeague.name}</div>
            <div className="text-gray-600">Rank #{leagueData.userRank} • {leagueData.userPoints} points</div>
          </div>
        </motion.div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>League Progress</span>
            <span>{pointsToNextLeague} points to Platinum</span>
          </div>
          <Progress value={leagueProgress} className="h-3" />
        </div>
      </div>

      {/* Season Info */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-full">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold">{leagueData.seasonInfo.name}</div>
                <div className="text-sm text-gray-600">{leagueData.seasonInfo.theme}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-orange-600">{leagueData.seasonInfo.daysRemaining} days</div>
              <div className="text-sm text-gray-600">remaining</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-gray-100 rounded-lg p-1">
          {(['leaderboard', 'challenges', 'rewards'] as const).map((tab) => (
            <Button
              key={tab}
              variant={selectedTab === tab ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSelectedTab(tab)}
              className="capitalize"
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>

      {/* Leaderboard Tab */}
      {selectedTab === 'leaderboard' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                League Leaderboard
              </CardTitle>
              <CardDescription>
                Top players in {leagueData.currentLeague.name}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leagueData.leaderboard.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      entry.username === 'You' ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex-shrink-0 w-8 flex justify-center">
                      {getRankIcon(entry.rank)}
                    </div>
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={entry.avatar} />
                      <AvatarFallback>{entry.username[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${
                          entry.username === 'You' ? 'text-blue-600' : ''
                        }`}>
                          {entry.username}
                        </span>
                        {entry.badge && (
                          <Badge variant="secondary" className="text-xs">
                            {entry.badge}
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">
                        {entry.streak} day streak
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{entry.points.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">points</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Challenges Tab */}
      {selectedTab === 'challenges' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {leagueData.challenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={challenge.completed ? 'bg-green-50 border-green-200' : ''}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{challenge.title}</h3>
                          <Badge className={difficultyColors[challenge.difficulty]}>
                            {challenge.difficulty}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Zap className="h-4 w-4 text-yellow-500" />
                            <span>{challenge.points} points</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Timer className="h-4 w-4 text-red-500" />
                            <span>{challenge.timeLimit}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {challenge.completed ? (
                          <Badge className="bg-green-100 text-green-800">Completed</Badge>
                        ) : challenge.progress === challenge.maxProgress ? (
                          <Button
                            size="sm"
                            onClick={() => handleCompleteChallenge(challenge.id)}
                          >
                            Claim
                          </Button>
                        ) : (
                          <div className="text-sm text-gray-600">
                            {challenge.progress}/{challenge.maxProgress}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {!challenge.completed && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>Progress</span>
                          <span>{challenge.progress}/{challenge.maxProgress}</span>
                        </div>
                        <Progress 
                          value={(challenge.progress / challenge.maxProgress) * 100} 
                          className="h-2" 
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Rewards Tab */}
      {selectedTab === 'rewards' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5" />
                Season Rewards
              </CardTitle>
              <CardDescription>
                Rewards based on your final league position
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leagueData.rewards.map((reward, index) => (
                  <div key={reward.id} className="flex items-center gap-3 p-3 rounded-lg border">
                    <div className="flex-shrink-0">
                      {getRankIcon(reward.rank)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{reward.title}</span>
                        {reward.exclusive && (
                          <Badge className="bg-purple-100 text-purple-800">
                            <Sparkles className="h-3 w-3 mr-1" />
                            Exclusive
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{reward.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-yellow-600">
                        {reward.giftCoins} GiftCoins
                      </div>
                      {reward.badge && (
                        <div className="text-xs text-gray-600">{reward.badge} Badge</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}