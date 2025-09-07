"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  Flame, 
  Trophy, 
  Calendar, 
  Gift, 
  Star, 
  Zap,
  Target,
  Award,
  TrendingUp
} from 'lucide-react'

interface StreakData {
  current: number
  longest: number
  lastActivity: string
  nextMilestone: number
  streakType: 'daily' | 'weekly' | 'monthly'
  rewards: StreakReward[]
}

interface StreakReward {
  id: string
  milestone: number
  title: string
  description: string
  giftCoins: number
  badge?: string
  claimed: boolean
}

interface GiftStreaksProps {
  userId?: string
  onStreakUpdate?: (streak: number) => void
}

const mockStreakData: StreakData = {
  current: 7,
  longest: 15,
  lastActivity: '2024-01-15',
  nextMilestone: 10,
  streakType: 'daily',
  rewards: [
    {
      id: '1',
      milestone: 3,
      title: 'First Steps',
      description: 'Complete 3 days in a row',
      giftCoins: 50,
      badge: 'Beginner',
      claimed: true
    },
    {
      id: '2',
      milestone: 7,
      title: 'Week Warrior',
      description: 'Complete 7 days in a row',
      giftCoins: 150,
      badge: 'Consistent',
      claimed: true
    },
    {
      id: '3',
      milestone: 10,
      title: 'Perfect Ten',
      description: 'Complete 10 days in a row',
      giftCoins: 300,
      badge: 'Dedicated',
      claimed: false
    },
    {
      id: '4',
      milestone: 30,
      title: 'Monthly Master',
      description: 'Complete 30 days in a row',
      giftCoins: 1000,
      badge: 'Legend',
      claimed: false
    }
  ]
}

export function GiftStreaks({ userId, onStreakUpdate }: GiftStreaksProps) {
  const [streakData, setStreakData] = useState<StreakData>(mockStreakData)
  const [showCelebration, setShowCelebration] = useState(false)
  const [selectedTab, setSelectedTab] = useState<'current' | 'rewards' | 'history'>('current')

  useEffect(() => {
    // Simulate streak data loading
    const loadStreakData = async () => {
      // In real app, fetch from API
      setStreakData(mockStreakData)
    }

    loadStreakData()
  }, [userId])

  const handleClaimReward = (rewardId: string) => {
    setStreakData(prev => ({
      ...prev,
      rewards: prev.rewards.map(reward => 
        reward.id === rewardId 
          ? { ...reward, claimed: true }
          : reward
      )
    }))
    setShowCelebration(true)
    setTimeout(() => setShowCelebration(false), 3000)
  }

  const getStreakIcon = (streak: number) => {
    if (streak >= 30) return <Trophy className="h-6 w-6 text-yellow-500" />
    if (streak >= 10) return <Award className="h-6 w-6 text-purple-500" />
    if (streak >= 7) return <Star className="h-6 w-6 text-blue-500" />
    return <Flame className="h-6 w-6 text-orange-500" />
  }

  const progressToNext = (streakData.current / streakData.nextMilestone) * 100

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
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block mb-4"
              >
                <Trophy className="h-16 w-16 text-yellow-500" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Reward Claimed!</h3>
              <p className="text-gray-600">Keep up the amazing streak!</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center space-y-2">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center gap-2 text-3xl font-bold"
        >
          {getStreakIcon(streakData.current)}
          <span>{streakData.current} Day Streak</span>
        </motion.div>
        <p className="text-gray-600">Keep the momentum going!</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-gray-100 rounded-lg p-1">
          {(['current', 'rewards', 'history'] as const).map((tab) => (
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

      {/* Current Streak Tab */}
      {selectedTab === 'current' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Current Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Progress to next milestone</span>
                <span className="text-sm text-gray-600">
                  {streakData.current}/{streakData.nextMilestone} days
                </span>
              </div>
              <Progress value={progressToNext} className="h-3" />
              
              <Separator />
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{streakData.current}</div>
                  <div className="text-sm text-gray-600">Current Streak</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">{streakData.longest}</div>
                  <div className="text-sm text-gray-600">Longest Streak</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Next Milestone
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-2">
                <div className="text-lg font-semibold">
                  {streakData.nextMilestone - streakData.current} days to go!
                </div>
                <p className="text-gray-600">
                  Reach {streakData.nextMilestone} days to unlock the next reward
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Rewards Tab */}
      {selectedTab === 'rewards' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {streakData.rewards.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`${reward.claimed ? 'bg-green-50 border-green-200' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${
                        reward.claimed ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {reward.claimed ? (
                          <Trophy className="h-5 w-5 text-green-600" />
                        ) : (
                          <Gift className="h-5 w-5 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold">{reward.title}</div>
                        <div className="text-sm text-gray-600">{reward.description}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary">
                            <Zap className="h-3 w-3 mr-1" />
                            {reward.giftCoins} GiftCoins
                          </Badge>
                          {reward.badge && (
                            <Badge variant="outline">{reward.badge}</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {reward.claimed ? (
                        <Badge className="bg-green-100 text-green-800">Claimed</Badge>
                      ) : streakData.current >= reward.milestone ? (
                        <Button
                          size="sm"
                          onClick={() => handleClaimReward(reward.id)}
                        >
                          Claim
                        </Button>
                      ) : (
                        <Badge variant="outline">
                          {reward.milestone} days
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* History Tab */}
      {selectedTab === 'history' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Streak History
              </CardTitle>
              <CardDescription>
                Your gift discovery journey over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: '2024-01-15', streak: 7, activity: 'Found perfect gift for mom' },
                  { date: '2024-01-14', streak: 6, activity: 'Discovered trending tech gifts' },
                  { date: '2024-01-13', streak: 5, activity: 'Used Mystery Mode' },
                  { date: '2024-01-12', streak: 4, activity: 'Shared gift with friends' },
                  { date: '2024-01-11', streak: 3, activity: 'Completed AI quiz' }
                ].map((entry, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">{entry.streak}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{entry.activity}</div>
                      <div className="text-xs text-gray-500">{entry.date}</div>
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