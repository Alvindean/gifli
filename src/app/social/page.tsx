"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GroupGifting } from '@/components/social/group-gifting'
import { GiftStories } from '@/components/social/gift-stories'
import { SocialProof } from '@/components/social/social-proof'
import { NetworkRecommendations } from '@/components/social/network-recommendations'
import { 
  Users, 
  Gift, 
  Heart, 
  Share2,
  TrendingUp,
  Star,
  MessageCircle,
  UserPlus,
  Sparkles,
  Award,
  Target,
  Zap
} from 'lucide-react'

interface SocialStats {
  totalConnections: number
  activeGroups: number
  storiesShared: number
  recommendationsReceived: number
  giftsSent: number
  giftsReceived: number
}

interface QuickAction {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  color: string
  action: () => void
}

interface RecentActivity {
  id: string
  type: 'group_gift' | 'story' | 'recommendation' | 'connection'
  title: string
  description: string
  timestamp: string
  avatar?: string
  badge?: string
}

const mockStats: SocialStats = {
  totalConnections: 127,
  activeGroups: 3,
  storiesShared: 12,
  recommendationsReceived: 28,
  giftsSent: 45,
  giftsReceived: 38
}

const mockRecentActivity: RecentActivity[] = [
  {
    id: '1',
    type: 'group_gift',
    title: 'Sarah\'s Birthday Fund',
    description: 'Reached 80% of goal with 8 contributors',
    timestamp: '2 hours ago',
    badge: 'Active'
  },
  {
    id: '2',
    type: 'story',
    title: 'Coffee Subscription Success',
    description: 'Your story received 24 likes and 8 comments',
    timestamp: '5 hours ago',
    badge: 'Popular'
  },
  {
    id: '3',
    type: 'recommendation',
    title: 'New Recommendation',
    description: 'Michael suggested "Smart Plant Care System" for Emma',
    timestamp: '1 day ago',
    badge: '92% match'
  },
  {
    id: '4',
    type: 'connection',
    title: 'New Connection',
    description: 'Lisa Wang accepted your connection request',
    timestamp: '2 days ago',
    avatar: '/avatars/lisa.jpg'
  }
]

export default function SocialPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [showWelcome, setShowWelcome] = useState(true)

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'Start Group Gift',
      description: 'Pool resources with friends for a meaningful gift',
      icon: <Users className="h-6 w-6" />,
      color: 'bg-blue-500',
      action: () => setActiveTab('group-gifting')
    },
    {
      id: '2',
      title: 'Share Story',
      description: 'Tell others about your gifting experience',
      icon: <MessageCircle className="h-6 w-6" />,
      color: 'bg-green-500',
      action: () => setActiveTab('stories')
    },
    {
      id: '3',
      title: 'Find Recommendations',
      description: 'Discover gifts suggested by your network',
      icon: <Sparkles className="h-6 w-6" />,
      color: 'bg-purple-500',
      action: () => setActiveTab('recommendations')
    },
    {
      id: '4',
      title: 'Connect Friends',
      description: 'Invite friends to join your gifting network',
      icon: <UserPlus className="h-6 w-6" />,
      color: 'bg-orange-500',
      action: () => console.log('Invite friends')
    }
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'group_gift':
        return <Users className="h-4 w-4" />
      case 'story':
        return <MessageCircle className="h-4 w-4" />
      case 'recommendation':
        return <Sparkles className="h-4 w-4" />
      case 'connection':
        return <UserPlus className="h-4 w-4" />
      default:
        return <Gift className="h-4 w-4" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'group_gift':
        return 'text-blue-600 bg-blue-100'
      case 'story':
        return 'text-green-600 bg-green-100'
      case 'recommendation':
        return 'text-purple-600 bg-purple-100'
      case 'connection':
        return 'text-orange-600 bg-orange-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Message */}
      {showWelcome && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-2xl">Welcome to Social Gifting! 🎉</CardTitle>
                  <CardDescription className="text-purple-100">
                    Connect with friends, share experiences, and discover amazing gifts together
                  </CardDescription>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-white hover:bg-white/20"
                  onClick={() => setShowWelcome(false)}
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="h-4 w-4" />
                  </div>
                  <span className="text-sm">{mockStats.totalConnections} connections</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Gift className="h-4 w-4" />
                  </div>
                  <span className="text-sm">{mockStats.giftsSent} gifts shared</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Star className="h-4 w-4" />
                  </div>
                  <span className="text-sm">{mockStats.storiesShared} stories told</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Main Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="grid w-full max-w-2xl grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="group-gifting">Group Gifts</TabsTrigger>
            <TabsTrigger value="stories">Stories</TabsTrigger>
            <TabsTrigger value="recommendations">Discover</TabsTrigger>
            <TabsTrigger value="social-proof">Community</TabsTrigger>
          </TabsList>
        </div>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Network Size</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockStats.totalConnections}</div>
                <p className="text-xs text-muted-foreground">
                  +12 new connections this month
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Groups</CardTitle>
                <Gift className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockStats.activeGroups}</div>
                <p className="text-xs text-muted-foreground">
                  2 reaching goals soon
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Stories Shared</CardTitle>
                <MessageCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockStats.storiesShared}</div>
                <p className="text-xs text-muted-foreground">
                  1,247 total reactions received
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Recommendations</CardTitle>
                <Sparkles className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockStats.recommendationsReceived}</div>
                <p className="text-xs text-muted-foreground">
                  92% average match score
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Gifts Sent</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockStats.giftsSent}</div>
                <p className="text-xs text-muted-foreground">
                  +8 this month
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Gifts Received</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{mockStats.giftsReceived}</div>
                <p className="text-xs text-muted-foreground">
                  4.9★ average satisfaction
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Quick Actions
              </CardTitle>
              <CardDescription>
                Jump into your most common social gifting activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {quickActions.map((action) => (
                  <motion.div
                    key={action.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center gap-3 w-full"
                      onClick={action.action}
                    >
                      <div className={`h-12 w-12 ${action.color} rounded-full flex items-center justify-center text-white`}>
                        {action.icon}
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{action.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {action.description}
                        </div>
                      </div>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Stay updated with your social gifting network
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{activity.title}</div>
                      <div className="text-sm text-muted-foreground">{activity.description}</div>
                    </div>
                    <div className="text-right">
                      {activity.badge && (
                        <Badge variant="secondary" className="mb-1">
                          {activity.badge}
                        </Badge>
                      )}
                      <div className="text-xs text-muted-foreground">{activity.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Group Gifting Tab */}
        <TabsContent value="group-gifting">
          <GroupGifting />
        </TabsContent>

        {/* Stories Tab */}
        <TabsContent value="stories">
          <GiftStories />
        </TabsContent>

        {/* Recommendations Tab */}
        <TabsContent value="recommendations">
          <NetworkRecommendations />
        </TabsContent>

        {/* Social Proof Tab */}
        <TabsContent value="social-proof">
          <SocialProof />
        </TabsContent>
      </Tabs>
    </div>
  )
}