"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  MessageCircle, 
  Bot, 
  Sparkles, 
  Zap, 
  Brain, 
  Heart,
  Gift,
  Star,
  TrendingUp,
  Users,
  Clock,
  Award,
  Settings,
  HelpCircle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import GiftBotChat from '@/components/chat/giftbot-chat'

interface ChatStats {
  totalConversations: number
  averageResponseTime: number
  satisfactionRate: number
  giftsRecommended: number
  successfulMatches: number
}

interface AICapability {
  name: string
  description: string
  icon: React.ReactNode
  accuracy: number
  examples: string[]
}

const ChatPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('chat')
  const [chatStats, setChatStats] = useState<ChatStats>({
    totalConversations: 0,
    averageResponseTime: 0,
    satisfactionRate: 0,
    giftsRecommended: 0,
    successfulMatches: 0
  })

  // Mock stats data
  useEffect(() => {
    setChatStats({
      totalConversations: 12847,
      averageResponseTime: 1.2,
      satisfactionRate: 94.8,
      giftsRecommended: 45623,
      successfulMatches: 38291
    })
  }, [])

  const aiCapabilities: AICapability[] = [
    {
      name: 'Natural Language Understanding',
      description: 'Advanced NLP to understand context, intent, and sentiment in conversations',
      icon: <Brain className="w-5 h-5" />,
      accuracy: 96.2,
      examples: [
        'Understanding complex gift requests',
        'Detecting emotional context',
        'Extracting key preferences'
      ]
    },
    {
      name: 'Personalized Recommendations',
      description: 'AI-powered gift matching based on recipient profiles and preferences',
      icon: <Heart className="w-5 h-5" />,
      accuracy: 92.8,
      examples: [
        'Age-appropriate suggestions',
        'Interest-based matching',
        'Budget-conscious options'
      ]
    },
    {
      name: 'Contextual Intelligence',
      description: 'Understanding occasions, relationships, and cultural nuances',
      icon: <Sparkles className="w-5 h-5" />,
      accuracy: 89.5,
      examples: [
        'Occasion-specific gifts',
        'Relationship dynamics',
        'Cultural considerations'
      ]
    },
    {
      name: 'Trend Analysis',
      description: 'Real-time analysis of gift trends and popularity patterns',
      icon: <TrendingUp className="w-5 h-5" />,
      accuracy: 94.1,
      examples: [
        'Seasonal trends',
        'Viral gift items',
        'Emerging categories'
      ]
    }
  ]

  const quickStartPrompts = [
    {
      category: 'Occasions',
      prompts: [
        "Find a birthday gift for my 25-year-old sister",
        "Anniversary gift ideas for my wife",
        "Graduation present for a college student",
        "Christmas gifts for the whole family"
      ]
    },
    {
      category: 'Recipients',
      prompts: [
        "Gifts for a tech-savvy dad",
        "Present for a book-loving friend",
        "Gift for a fitness enthusiast",
        "Something special for grandparents"
      ]
    },
    {
      category: 'Budget',
      prompts: [
        "Thoughtful gifts under $50",
        "Luxury gifts for special occasions",
        "Budget-friendly stocking stuffers",
        "Premium gifts worth splurging on"
      ]
    },
    {
      category: 'Trending',
      prompts: [
        "What's trending in gifts right now?",
        "Popular gifts this season",
        "Viral gift ideas on social media",
        "Most wished-for items"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <div className="relative">
                  <MessageCircle className="w-6 h-6" />
                  <Bot className="w-3 h-3 absolute -bottom-1 -right-1 text-primary" />
                </div>
                GiftBot AI Chat
              </h1>
              <p className="text-muted-foreground mt-1">
                Your intelligent gift assistant powered by advanced NLP
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="flex items-center gap-1">
                <Zap className="w-3 h-3" />
                AI Powered
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                {chatStats.satisfactionRate}% Satisfaction
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="chat">Chat Interface</TabsTrigger>
            <TabsTrigger value="capabilities">AI Capabilities</TabsTrigger>
            <TabsTrigger value="quick-start">Quick Start</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Chat Interface */}
              <div className="lg:col-span-3">
                <GiftBotChat 
                  showHeader={false}
                  maxHeight="700px"
                  className="h-[700px]"
                />
              </div>

              {/* Chat Info Sidebar */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5" />
                      GiftBot Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Status</span>
                      <Badge variant="default" className="bg-green-500">
                        Online
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Response Time</span>
                      <span className="text-sm text-muted-foreground">
                        ~{chatStats.averageResponseTime}s
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Accuracy</span>
                      <span className="text-sm text-muted-foreground">96.2%</span>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Features</h4>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <Sparkles className="w-3 h-3 text-yellow-500" />
                          Natural Language Processing
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Heart className="w-3 h-3 text-red-500" />
                          Personalized Recommendations
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <TrendingUp className="w-3 h-3 text-blue-500" />
                          Real-time Trend Analysis
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Brain className="w-3 h-3 text-purple-500" />
                          Contextual Understanding
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <HelpCircle className="w-5 h-5" />
                      Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <p>Be specific about the recipient and occasion for better recommendations</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <p>Mention your budget range to get appropriate suggestions</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <p>Ask about trending items or seasonal recommendations</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <p>Use voice input for hands-free interaction</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="capabilities" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {aiCapabilities.map((capability, index) => (
                <motion.div
                  key={capability.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        {capability.icon}
                        {capability.name}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Progress value={capability.accuracy} className="flex-1" />
                        <span className="text-sm font-medium">{capability.accuracy}%</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        {capability.description}
                      </p>
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">Examples:</h4>
                        <ul className="space-y-1">
                          {capability.examples.map((example, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                              <div className="w-1 h-1 rounded-full bg-muted-foreground" />
                              {example}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="quick-start" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quickStartPrompts.map((section, index) => (
                <motion.div
                  key={section.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gift className="w-5 h-5" />
                        {section.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {section.prompts.map((prompt, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            className="w-full justify-start text-left h-auto p-3"
                            onClick={() => {
                              setActiveTab('chat')
                              // This would trigger the chat with the prompt
                              console.log('Starting chat with:', prompt)
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <MessageCircle className="w-4 h-4" />
                              <span className="text-sm">{prompt}</span>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Chats</CardTitle>
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{chatStats.totalConversations.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      +12% from last month
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Response</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{chatStats.averageResponseTime}s</div>
                    <p className="text-xs text-muted-foreground">
                      -0.3s improvement
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
                    <Star className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{chatStats.satisfactionRate}%</div>
                    <p className="text-xs text-muted-foreground">
                      +2.1% this month
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Gifts Suggested</CardTitle>
                    <Gift className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{chatStats.giftsRecommended.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      +18% from last month
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {Math.round((chatStats.successfulMatches / chatStats.giftsRecommended) * 100)}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Gift match success
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Performance Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Performance Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-muted-foreground/25 rounded-lg">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">Performance Analytics</h3>
                    <p className="text-muted-foreground">
                      Detailed charts showing conversation trends, response times, and user satisfaction over time.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ChatPage