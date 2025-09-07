'use client'

import React, { useState, useEffect } from 'react'
import { Search, Sparkles, Gift, TrendingUp, Users, Zap, Brain, Heart, Star, ShoppingCart, User, Bell, Menu, Bot, Activity, Network } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import AISearch from '@/components/ai-search'
import MysteryMode from '@/components/mystery-mode'
import TrendingGifts from '@/components/trending-gifts'
import GiftBox3D from '@/components/3d-gift-box'
import { initializeAIEngines, getAIEnginesStatus } from '@/lib/ai'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [giftCoins, setGiftCoins] = useState(1250)
  const [streak, setStreak] = useState(7)
  const [aiEnginesStatus, setAiEnginesStatus] = useState<any>(null)
  const [selectedRecommendations, setSelectedRecommendations] = useState<any[]>([])

  // Initialize AI engines on component mount
  useEffect(() => {
    const engines = initializeAIEngines()
    const status = getAIEnginesStatus()
    setAiEnginesStatus(status)
  }, [])

  const handleAIRecommendations = (recommendations: any[]) => {
    setSelectedRecommendations(recommendations)
  }

  const handleGiftSelect = (gift: any) => {
    console.log('Selected gift:', gift)
    // In a real app, this would add to cart or wishlist
  }

  const trendingGifts = [
    { id: 1, name: 'Smart Watch Pro', price: 299, rating: 4.8, category: 'Tech', confidence: 95 },
    { id: 2, name: 'Artisan Coffee Set', price: 89, rating: 4.9, category: 'Lifestyle', confidence: 92 },
    { id: 3, name: 'Wireless Earbuds', price: 159, rating: 4.7, category: 'Tech', confidence: 88 },
    { id: 4, name: 'Luxury Skincare Kit', price: 125, rating: 4.6, category: 'Beauty', confidence: 90 },
  ]

  // AI systems status from our engines
  const aiFeatures = aiEnginesStatus ? [
    {
      icon: Brain,
      title: 'Cross-Platform Behavioral Sync',
      description: 'Analyzes behavior across 7+ platforms with real-time synchronization every 5 seconds',
      status: aiEnginesStatus.behavioral.isOnline ? 'Active' : 'Offline',
      accuracy: Math.round(aiEnginesStatus.behavioral.accuracy * 100),
      processed: aiEnginesStatus.behavioral.totalProfiles
    },
    {
      icon: Users,
      title: 'Social Graph Intelligence',
      description: 'Maps social networks and relationship strengths for personalized recommendations',
      status: aiEnginesStatus.social.isOnline ? 'Learning' : 'Offline',
      accuracy: Math.round(aiEnginesStatus.social.accuracy * 100),
      processed: aiEnginesStatus.social.totalNodes
    },
    {
      icon: Sparkles,
      title: 'Contextual AI Assistant',
      description: 'Natural language processing with 89% accuracy for gift discovery',
      status: aiEnginesStatus.assistant.isOnline ? 'Online' : 'Offline',
      accuracy: Math.round(aiEnginesStatus.assistant.accuracy * 100),
      processed: aiEnginesStatus.assistant.totalConversations
    }
  ] : [
    {
      icon: Brain,
      title: 'Cross-Platform Behavioral Sync',
      description: 'Analyzes behavior across 7+ platforms with real-time synchronization every 5 seconds',
      status: 'Active'
    },
    {
      icon: Users,
      title: 'Social Graph Intelligence',
      description: 'Maps social networks and relationship strengths for personalized recommendations',
      status: 'Learning'
    },
    {
      icon: Sparkles,
      title: 'Contextual AI Assistant',
      description: 'Natural language processing with 89% accuracy for gift discovery',
      status: 'Online'
    }
  ]

  const handleSearch = async () => {
    setIsLoading(true)
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Gift className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                GIFLI
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="flex items-center space-x-1">
                <Zap className="h-4 w-4" />
                <span>{giftCoins} GiftCoins</span>
              </Badge>
              <Badge variant="outline" className="flex items-center space-x-1">
                <TrendingUp className="h-4 w-4" />
                <span>{streak} Day Streak</span>
              </Badge>
              <Button>Sign In</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="relative">
            {/* 3D Gift Box - Right Side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute top-0 right-0 z-10 hidden lg:block"
            >
              <GiftBox3D className="" />
            </motion.div>
            
            {/* Main Content - Centered */}
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  AI-Powered Gift Discovery
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                  Discover perfect gifts with advanced AI that analyzes behavior across platforms, 
                  maps social networks, and provides contextual recommendations with 89% accuracy.
                </p>
              </motion.div>
            </div>
          </div>

          {/* AI Search */}
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl mx-auto mb-12"
            >
              <AISearch onRecommendations={handleAIRecommendations} />
            </motion.div>
          </div>

          {/* Quick Actions */}
          <div className="text-center">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Mystery Mode */}
            <div className="lg:col-span-1">
              <MysteryMode onGiftSelect={handleGiftSelect} />
            </div>
            
            {/* Quick Action Cards */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Sparkles, label: 'AI Quiz', color: 'from-blue-500 to-cyan-500' },
                { icon: TrendingUp, label: 'Trending', color: 'from-green-500 to-emerald-500' },
                { icon: Heart, label: 'Wishlist', color: 'from-purple-500 to-violet-500' },
                { icon: Users, label: 'Group Gifts', color: 'from-orange-500 to-red-500' },
              ].map((action, index) => (
                <motion.div
                  key={action.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <Button
                    variant="outline"
                    className={`w-full h-20 flex flex-col items-center space-y-2 bg-gradient-to-r ${action.color} text-white border-0 hover:scale-105 transition-transform`}
                  >
                    <action.icon className="h-6 w-6" />
                    <span className="text-sm font-medium">{action.label}</span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* AI Systems Status */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Advanced AI Systems</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {aiFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <feature.icon className="h-8 w-8 text-blue-600" />
                      <Badge 
                        variant={feature.status === 'Active' || feature.status === 'Online' || feature.status === 'Learning' ? 'default' : 'secondary'}
                        className={feature.status === 'Active' || feature.status === 'Online' || feature.status === 'Learning' ? 'bg-green-500' : ''}
                      >
                        {feature.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm mb-4">
                      {feature.description}
                    </CardDescription>
                    {feature.accuracy && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Accuracy</span>
                          <span className="font-medium">{feature.accuracy}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${feature.accuracy}%` }}
                          ></div>
                        </div>
                        {feature.processed && (
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Processed</span>
                            <span>{feature.processed}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Gifts */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <TrendingGifts onGiftSelect={handleGiftSelect} maxItems={8} />
        </div>
      </section>

      {/* AI Recommendations */}
      {selectedRecommendations.length > 0 && (
        <section className="py-16 px-4 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-8 justify-center">
                <div className="p-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-800">AI Recommendations</h2>
                  <p className="text-gray-600">Personalized suggestions just for you</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedRecommendations.map((rec, index) => (
                  <motion.div
                    key={rec.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden border-2 border-purple-100">
                      <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Gift className="h-12 w-12 text-purple-400" />
                        </div>
                        <Badge className="absolute top-3 left-3 bg-green-500 text-white">
                          {rec.successPrediction}% match
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-gray-800 mb-2">{rec.name}</h3>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{rec.description}</p>
                        <p className="text-xs text-purple-600 mb-3 italic">{rec.reasoning}</p>
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-bold text-lg text-gray-800">${rec.price}</span>
                          <Badge variant="outline">{rec.category}</Badge>
                        </div>
                        <Button 
                          onClick={() => handleGiftSelect(rec)}
                          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl"
                        >
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Gift className="h-6 w-6" />
            <span className="text-xl font-bold">GIFLI</span>
          </div>
          <p className="text-gray-400 mb-4">
            AI-Powered Gift Discovery Platform
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>12,547 Users</span>
            <span>•</span>
            <span>$89K Revenue</span>
            <span>•</span>
            <span>99.8% Uptime</span>
          </div>
        </div>
      </footer>
    </div>
  )
}