"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  Coins, 
  Zap, 
  Gift, 
  ShoppingCart, 
  Star, 
  Trophy,
  TrendingUp,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Award
} from 'lucide-react'

interface GiftCoinData {
  balance: number
  totalEarned: number
  totalSpent: number
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond'
  nextTierThreshold: number
  transactions: Transaction[]
  rewards: CoinReward[]
}

interface Transaction {
  id: string
  type: 'earned' | 'spent'
  amount: number
  description: string
  date: string
  category: 'streak' | 'quiz' | 'social' | 'purchase' | 'bonus'
}

interface CoinReward {
  id: string
  title: string
  description: string
  cost: number
  category: 'discount' | 'premium' | 'exclusive' | 'boost'
  available: boolean
  claimed: boolean
  icon: string
}

interface GiftCoinSystemProps {
  userId?: string
  onBalanceUpdate?: (balance: number) => void
}

const mockGiftCoinData: GiftCoinData = {
  balance: 1250,
  totalEarned: 2800,
  totalSpent: 1550,
  tier: 'Gold',
  nextTierThreshold: 3000,
  transactions: [
    {
      id: '1',
      type: 'earned',
      amount: 150,
      description: '7-day streak bonus',
      date: '2024-01-15',
      category: 'streak'
    },
    {
      id: '2',
      type: 'earned',
      amount: 100,
      description: 'AI Quiz completion',
      date: '2024-01-14',
      category: 'quiz'
    },
    {
      id: '3',
      type: 'spent',
      amount: 200,
      description: '10% discount coupon',
      date: '2024-01-13',
      category: 'purchase'
    },
    {
      id: '4',
      type: 'earned',
      amount: 75,
      description: 'Gift shared with friends',
      date: '2024-01-12',
      category: 'social'
    },
    {
      id: '5',
      type: 'earned',
      amount: 300,
      description: 'Mystery Mode discovery',
      date: '2024-01-11',
      category: 'bonus'
    }
  ],
  rewards: [
    {
      id: '1',
      title: '10% Discount',
      description: 'Get 10% off your next purchase',
      cost: 200,
      category: 'discount',
      available: true,
      claimed: false,
      icon: '🎫'
    },
    {
      id: '2',
      title: 'Premium AI Insights',
      description: 'Unlock advanced gift recommendations for 7 days',
      cost: 500,
      category: 'premium',
      available: true,
      claimed: false,
      icon: '🤖'
    },
    {
      id: '3',
      title: 'Exclusive Gift Access',
      description: 'Early access to limited edition gifts',
      cost: 800,
      category: 'exclusive',
      available: true,
      claimed: false,
      icon: '🎁'
    },
    {
      id: '4',
      title: 'Double Streak Boost',
      description: 'Double GiftCoins from streaks for 3 days',
      cost: 300,
      category: 'boost',
      available: true,
      claimed: false,
      icon: '⚡'
    }
  ]
}

const tierColors = {
  Bronze: 'text-orange-600 bg-orange-100',
  Silver: 'text-gray-600 bg-gray-100',
  Gold: 'text-yellow-600 bg-yellow-100',
  Platinum: 'text-purple-600 bg-purple-100',
  Diamond: 'text-blue-600 bg-blue-100'
}

export function GiftCoinSystem({ userId, onBalanceUpdate }: GiftCoinSystemProps) {
  const [coinData, setCoinData] = useState<GiftCoinData>(mockGiftCoinData)
  const [selectedTab, setSelectedTab] = useState<'overview' | 'rewards' | 'history'>('overview')
  const [showRedeemAnimation, setShowRedeemAnimation] = useState(false)

  useEffect(() => {
    // Simulate data loading
    const loadCoinData = async () => {
      setCoinData(mockGiftCoinData)
      onBalanceUpdate?.(mockGiftCoinData.balance)
    }

    loadCoinData()
  }, [userId, onBalanceUpdate])

  const handleRedeemReward = (rewardId: string) => {
    const reward = coinData.rewards.find(r => r.id === rewardId)
    if (!reward || coinData.balance < reward.cost) return

    setCoinData(prev => ({
      ...prev,
      balance: prev.balance - reward.cost,
      totalSpent: prev.totalSpent + reward.cost,
      rewards: prev.rewards.map(r => 
        r.id === rewardId ? { ...r, claimed: true } : r
      ),
      transactions: [
        {
          id: Date.now().toString(),
          type: 'spent',
          amount: reward.cost,
          description: reward.title,
          date: new Date().toISOString().split('T')[0],
          category: 'purchase'
        },
        ...prev.transactions
      ]
    }))

    setShowRedeemAnimation(true)
    setTimeout(() => setShowRedeemAnimation(false), 3000)
    onBalanceUpdate?.(coinData.balance - reward.cost)
  }

  const tierProgress = (coinData.totalEarned / coinData.nextTierThreshold) * 100

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'streak': return <Zap className="h-4 w-4" />
      case 'quiz': return <Star className="h-4 w-4" />
      case 'social': return <Gift className="h-4 w-4" />
      case 'purchase': return <ShoppingCart className="h-4 w-4" />
      case 'bonus': return <Trophy className="h-4 w-4" />
      default: return <Coins className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Redeem Animation */}
      <AnimatePresence>
        {showRedeemAnimation && (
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
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1 }}
                className="inline-block mb-4"
              >
                <Coins className="h-16 w-16 text-yellow-500" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Reward Redeemed!</h3>
              <p className="text-gray-600">Your reward has been activated</p>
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
          <div className="p-3 bg-yellow-100 rounded-full">
            <Coins className="h-8 w-8 text-yellow-600" />
          </div>
          <div className="text-left">
            <div className="text-3xl font-bold">{coinData.balance.toLocaleString()}</div>
            <div className="text-gray-600">GiftCoins</div>
          </div>
        </motion.div>
        
        <Badge className={`${tierColors[coinData.tier]} border-0`}>
          <Award className="h-4 w-4 mr-1" />
          {coinData.tier} Tier
        </Badge>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-gray-100 rounded-lg p-1">
          {(['overview', 'rewards', 'history'] as const).map((tab) => (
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

      {/* Overview Tab */}
      {selectedTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Balance Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {coinData.totalEarned.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Total Earned</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">
                    {coinData.totalSpent.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Total Spent</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {coinData.balance.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Current Balance</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Tier Progress
              </CardTitle>
              <CardDescription>
                Earn more GiftCoins to unlock the next tier
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Progress to next tier</span>
                <span className="text-sm text-gray-600">
                  {coinData.totalEarned}/{coinData.nextTierThreshold}
                </span>
              </div>
              <Progress value={tierProgress} className="h-3" />
              <div className="text-center text-sm text-gray-600">
                {coinData.nextTierThreshold - coinData.totalEarned} more GiftCoins to Platinum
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
          {coinData.rewards.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`${reward.claimed ? 'bg-gray-50 border-gray-200' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{reward.icon}</div>
                      <div>
                        <div className="font-semibold">{reward.title}</div>
                        <div className="text-sm text-gray-600">{reward.description}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary">
                            <Coins className="h-3 w-3 mr-1" />
                            {reward.cost} GiftCoins
                          </Badge>
                          <Badge variant="outline" className="capitalize">
                            {reward.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div>
                      {reward.claimed ? (
                        <Badge className="bg-gray-100 text-gray-800">Claimed</Badge>
                      ) : coinData.balance >= reward.cost ? (
                        <Button
                          size="sm"
                          onClick={() => handleRedeemReward(reward.id)}
                        >
                          Redeem
                        </Button>
                      ) : (
                        <Button size="sm" disabled>
                          Insufficient Coins
                        </Button>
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
                Transaction History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {coinData.transactions.map((transaction, index) => (
                  <div key={transaction.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'earned' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {transaction.type === 'earned' ? (
                        <ArrowUpRight className="h-4 w-4 text-green-600" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(transaction.category)}
                        <span className="font-medium">{transaction.description}</span>
                      </div>
                      <div className="text-xs text-gray-500">{transaction.date}</div>
                    </div>
                    <div className={`font-bold ${
                      transaction.type === 'earned' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'earned' ? '+' : '-'}{transaction.amount}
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