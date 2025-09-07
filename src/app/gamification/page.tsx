"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GiftStreaks } from '@/components/gamification/gift-streaks'
import { GiftCoinSystem } from '@/components/gamification/giftcoin-system'
import { MysteryLeague } from '@/components/gamification/mystery-league'
import { AIQuiz } from '@/components/gamification/ai-quiz'
import { 
  Flame, 
  Coins, 
  Trophy, 
  Brain,
  Star,
  Zap,
  Target,
  Award,
  TrendingUp,
  Users,
  Gift,
  Sparkles
} from 'lucide-react'

interface UserStats {
  currentStreak: number
  giftCoins: number
  leagueRank: number
  quizzesCompleted: number
  totalPoints: number
  level: number
  nextLevelXP: number
  currentXP: number
}

const mockUserStats: UserStats = {
  currentStreak: 7,
  giftCoins: 1250,
  leagueRank: 7,
  quizzesCompleted: 12,
  totalPoints: 3450,
  level: 8,
  nextLevelXP: 1000,
  currentXP: 750
}

export default function GamificationPage() {
  const [userStats, setUserStats] = useState<UserStats>(mockUserStats)
  const [selectedTab, setSelectedTab] = useState('overview')
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    // Simulate loading user stats
    const loadUserStats = async () => {
      // In real app, fetch from API
      setUserStats(mockUserStats)
    }

    loadUserStats()
    
    // Hide welcome message after 3 seconds
    const timer = setTimeout(() => setShowWelcome(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleStreakUpdate = (streak: number) => {
    setUserStats(prev => ({ ...prev, currentStreak: streak }))
  }

  const handleBalanceUpdate = (balance: number) => {
    setUserStats(prev => ({ ...prev, giftCoins: balance }))
  }

  const handleRankUpdate = (rank: number) => {
    setUserStats(prev => ({ ...prev, leagueRank: rank }))
  }

  const levelProgress = (userStats.currentXP / userStats.nextLevelXP) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Message */}
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg border">
              <Sparkles className="h-5 w-5 text-purple-500" />
              <span className="font-medium">Welcome to your gamification hub!</span>
            </div>
          </motion.div>
        )}

        {/* Header */}
        <div className="text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
          >
            Gamification Hub
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Level up your gift discovery journey with streaks, coins, and challenges
          </motion.p>
        </div>

        {/* User Level Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-full">
                    <Star className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">Level {userStats.level}</div>
                    <div className="text-white/80">Gift Discovery Expert</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold">{userStats.totalPoints.toLocaleString()}</div>
                  <div className="text-white/80 text-sm">Total Points</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to Level {userStats.level + 1}</span>
                  <span>{userStats.currentXP}/{userStats.nextLevelXP} XP</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-white rounded-full h-2 transition-all duration-500"
                    style={{ width: `${levelProgress}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-orange-100 rounded-full">
                  <Flame className="h-6 w-6 text-orange-500" />
                </div>
              </div>
              <div className="text-2xl font-bold">{userStats.currentStreak}</div>
              <div className="text-sm text-gray-600">Day Streak</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-yellow-100 rounded-full">
                  <Coins className="h-6 w-6 text-yellow-500" />
                </div>
              </div>
              <div className="text-2xl font-bold">{userStats.giftCoins.toLocaleString()}</div>
              <div className="text-sm text-gray-600">GiftCoins</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Trophy className="h-6 w-6 text-purple-500" />
                </div>
              </div>
              <div className="text-2xl font-bold">#{userStats.leagueRank}</div>
              <div className="text-sm text-gray-600">League Rank</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Brain className="h-6 w-6 text-blue-500" />
                </div>
              </div>
              <div className="text-2xl font-bold">{userStats.quizzesCompleted}</div>
              <div className="text-sm text-gray-600">Quizzes</div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-fit lg:grid-cols-4 mx-auto">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="streaks" className="flex items-center gap-2">
                <Flame className="h-4 w-4" />
                <span className="hidden sm:inline">Streaks</span>
              </TabsTrigger>
              <TabsTrigger value="coins" className="flex items-center gap-2">
                <Coins className="h-4 w-4" />
                <span className="hidden sm:inline">GiftCoins</span>
              </TabsTrigger>
              <TabsTrigger value="league" className="flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                <span className="hidden sm:inline">League</span>
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Quick Actions
                    </CardTitle>
                    <CardDescription>
                      Boost your progress with these activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setSelectedTab('streaks')}
                    >
                      <Flame className="h-4 w-4 mr-2" />
                      Check Daily Streak
                      <Badge className="ml-auto bg-orange-100 text-orange-800">+50 coins</Badge>
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                    >
                      <Brain className="h-4 w-4 mr-2" />
                      Take AI Quiz
                      <Badge className="ml-auto bg-blue-100 text-blue-800">+200 coins</Badge>
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setSelectedTab('league')}
                    >
                      <Trophy className="h-4 w-4 mr-2" />
                      View League Challenges
                      <Badge className="ml-auto bg-purple-100 text-purple-800">+300 coins</Badge>
                    </Button>
                  </CardContent>
                </Card>

                {/* Recent Achievements */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Recent Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      {
                        title: '7-Day Streak Master',
                        description: 'Completed 7 consecutive days',
                        icon: <Flame className="h-4 w-4 text-orange-500" />,
                        time: '2 hours ago'
                      },
                      {
                        title: 'Quiz Champion',
                        description: 'Scored 90% on personality quiz',
                        icon: <Brain className="h-4 w-4 text-blue-500" />,
                        time: '1 day ago'
                      },
                      {
                        title: 'Social Butterfly',
                        description: 'Shared 5 gifts with friends',
                        icon: <Users className="h-4 w-4 text-green-500" />,
                        time: '2 days ago'
                      }
                    ].map((achievement, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="p-2 bg-white rounded-full">
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{achievement.title}</div>
                          <div className="text-xs text-gray-600">{achievement.description}</div>
                        </div>
                        <div className="text-xs text-gray-500">{achievement.time}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* AI Quiz Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Featured AI Quiz
                  </CardTitle>
                  <CardDescription>
                    Discover your gift personality and earn rewards
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AIQuiz 
                    onQuizComplete={(result) => {
                      setUserStats(prev => ({
                        ...prev,
                        quizzesCompleted: prev.quizzesCompleted + 1,
                        giftCoins: prev.giftCoins + 200,
                        totalPoints: prev.totalPoints + result.score
                      }))
                    }}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            {/* Streaks Tab */}
            <TabsContent value="streaks">
              <GiftStreaks 
                onStreakUpdate={handleStreakUpdate}
              />
            </TabsContent>

            {/* GiftCoins Tab */}
            <TabsContent value="coins">
              <GiftCoinSystem 
                onBalanceUpdate={handleBalanceUpdate}
              />
            </TabsContent>

            {/* League Tab */}
            <TabsContent value="league">
              <MysteryLeague 
                onRankUpdate={handleRankUpdate}
              />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}