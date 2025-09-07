"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Gift, 
  Heart, 
  MessageCircle, 
  Share2, 
  Trophy, 
  Users, 
  Star,
  Clock,
  Filter,
  RefreshCw,
  Bell,
  BellOff
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { wsManager } from '@/lib/websocket'
import { getCacheManager, CacheKeys, CacheTags } from '@/lib/cache'
import { getNotificationManager } from '@/lib/notifications'

interface ActivityItem {
  id: string
  type: 'gift_sent' | 'gift_received' | 'achievement' | 'social_interaction' | 'review' | 'milestone' | 'system'
  userId: string
  userName: string
  userAvatar?: string
  title: string
  description: string
  timestamp: number
  metadata?: {
    giftId?: string
    giftName?: string
    giftImage?: string
    achievementId?: string
    achievementBadge?: string
    recipientId?: string
    recipientName?: string
    rating?: number
    amount?: number
    milestone?: string
    [key: string]: any
  }
  priority: 'low' | 'medium' | 'high'
  category: string
  isRead?: boolean
}

interface ActivityFeedProps {
  userId?: string
  maxItems?: number
  showFilters?: boolean
  showNotifications?: boolean
  autoRefresh?: boolean
  refreshInterval?: number
  className?: string
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({
  userId,
  maxItems = 50,
  showFilters = true,
  showNotifications = true,
  autoRefresh = true,
  refreshInterval = 30000,
  className = ''
}) => {
  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [filteredActivities, setFilteredActivities] = useState<ActivityItem[]>([])
  const [activeTab, setActiveTab] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<number>(Date.now())

  const cacheManager = getCacheManager()
  const notificationManager = getNotificationManager()

  // Mock data for demonstration
  const mockActivities: ActivityItem[] = [
    {
      id: '1',
      type: 'gift_sent',
      userId: 'user1',
      userName: 'Alice Johnson',
      userAvatar: '/avatars/alice.jpg',
      title: 'Gift Sent',
      description: 'Sent a Wireless Headphones to Bob',
      timestamp: Date.now() - 5 * 60 * 1000,
      metadata: {
        giftId: 'gift1',
        giftName: 'Wireless Headphones',
        giftImage: '/gifts/headphones.jpg',
        recipientId: 'user2',
        recipientName: 'Bob',
        amount: 129.99
      },
      priority: 'medium',
      category: 'gifts'
    },
    {
      id: '2',
      type: 'achievement',
      userId: 'user2',
      userName: 'Bob Smith',
      userAvatar: '/avatars/bob.jpg',
      title: 'Achievement Unlocked',
      description: 'Earned the "Gift Giver" badge',
      timestamp: Date.now() - 15 * 60 * 1000,
      metadata: {
        achievementId: 'gift_giver',
        achievementBadge: '🎁',
        milestone: '10 gifts sent'
      },
      priority: 'high',
      category: 'achievements'
    },
    {
      id: '3',
      type: 'social_interaction',
      userId: 'user3',
      userName: 'Carol Davis',
      userAvatar: '/avatars/carol.jpg',
      title: 'New Review',
      description: 'Left a 5-star review for Smart Watch',
      timestamp: Date.now() - 30 * 60 * 1000,
      metadata: {
        giftId: 'gift2',
        giftName: 'Smart Watch',
        rating: 5
      },
      priority: 'low',
      category: 'reviews'
    },
    {
      id: '4',
      type: 'milestone',
      userId: 'system',
      userName: 'Gifli System',
      userAvatar: '/icons/system.png',
      title: 'Platform Milestone',
      description: '10,000 gifts exchanged this month!',
      timestamp: Date.now() - 60 * 60 * 1000,
      metadata: {
        milestone: '10k_gifts',
        amount: 10000
      },
      priority: 'high',
      category: 'milestones'
    },
    {
      id: '5',
      type: 'gift_received',
      userId: 'user4',
      userName: 'David Wilson',
      userAvatar: '/avatars/david.jpg',
      title: 'Gift Received',
      description: 'Received a Coffee Maker from Emma',
      timestamp: Date.now() - 90 * 60 * 1000,
      metadata: {
        giftId: 'gift3',
        giftName: 'Coffee Maker',
        giftImage: '/gifts/coffee-maker.jpg',
        recipientId: 'user5',
        recipientName: 'Emma',
        amount: 89.99
      },
      priority: 'medium',
      category: 'gifts'
    }
  ]

  // Load activities from cache or API
  const loadActivities = useCallback(async () => {
    setIsLoading(true)
    
    try {
      // Try to get from cache first
      const cacheKey = userId ? CacheKeys.social(userId, 'activity_feed') : 'global_activity_feed'
      let cachedActivities = cacheManager?.get<ActivityItem[]>(cacheKey)
      
      if (cachedActivities && cachedActivities.length > 0) {
        setActivities(cachedActivities)
        setIsLoading(false)
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Use mock data for now
      const newActivities = mockActivities.slice(0, maxItems)
      
      // Cache the results
      cacheManager?.set(cacheKey, newActivities, {
        ttl: 5 * 60 * 1000, // 5 minutes
        tags: [CacheTags.SOCIAL, CacheTags.USER]
      })
      
      setActivities(newActivities)
      setLastUpdate(Date.now())
    } catch (error) {
      console.error('Failed to load activities:', error)
      // Fallback to mock data
      setActivities(mockActivities.slice(0, maxItems))
    } finally {
      setIsLoading(false)
    }
  }, [userId, maxItems, cacheManager])

  // Refresh activities
  const refreshActivities = useCallback(async () => {
    setIsRefreshing(true)
    
    // Clear cache
    const cacheKey = userId ? CacheKeys.social(userId, 'activity_feed') : 'global_activity_feed'
    cacheManager?.delete(cacheKey)
    
    await loadActivities()
    setIsRefreshing(false)
  }, [loadActivities, userId, cacheManager])

  // Filter activities based on active tab
  useEffect(() => {
    let filtered = activities
    
    if (activeTab !== 'all') {
      filtered = activities.filter(activity => {
        switch (activeTab) {
          case 'gifts':
            return activity.type === 'gift_sent' || activity.type === 'gift_received'
          case 'achievements':
            return activity.type === 'achievement'
          case 'social':
            return activity.type === 'social_interaction' || activity.type === 'review'
          case 'milestones':
            return activity.type === 'milestone' || activity.type === 'system'
          default:
            return true
        }
      })
    }
    
    setFilteredActivities(filtered)
  }, [activities, activeTab])

  // Setup WebSocket listeners for real-time updates
  useEffect(() => {
    const handleNewActivity = (data: any) => {
      const newActivity: ActivityItem = {
        id: data.id || `activity_${Date.now()}`,
        type: data.type,
        userId: data.userId,
        userName: data.userName,
        userAvatar: data.userAvatar,
        title: data.title,
        description: data.description,
        timestamp: data.timestamp || Date.now(),
        metadata: data.metadata,
        priority: data.priority || 'medium',
        category: data.category,
        isRead: false
      }
      
      setActivities(prev => [newActivity, ...prev.slice(0, maxItems - 1)])
      
      // Show notification if enabled
      if (notificationsEnabled && showNotifications) {
        notificationManager?.addNotification({
          type: 'info',
          title: 'New Activity',
          message: `${newActivity.userName}: ${newActivity.description}`,
          category: 'activity',
          priority: 'low'
        })
      }
    }

    wsManager.subscribe('activity_feed', handleNewActivity)
    wsManager.subscribe('gift_activity', handleNewActivity)
    wsManager.subscribe('social_activity', handleNewActivity)
    wsManager.subscribe('achievement_unlocked', handleNewActivity)

    return () => {
      wsManager.unsubscribe('activity_feed', handleNewActivity)
      wsManager.unsubscribe('gift_activity', handleNewActivity)
      wsManager.unsubscribe('social_activity', handleNewActivity)
      wsManager.unsubscribe('achievement_unlocked', handleNewActivity)
    }
  }, [maxItems, notificationsEnabled, showNotifications, notificationManager])

  // Auto refresh
  useEffect(() => {
    if (!autoRefresh) return
    
    const interval = setInterval(() => {
      refreshActivities()
    }, refreshInterval)
    
    return () => clearInterval(interval)
  }, [autoRefresh, refreshInterval, refreshActivities])

  // Initial load
  useEffect(() => {
    loadActivities()
  }, [loadActivities])

  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'gift_sent':
      case 'gift_received':
        return <Gift className="w-4 h-4" />
      case 'achievement':
        return <Trophy className="w-4 h-4" />
      case 'social_interaction':
        return <Users className="w-4 h-4" />
      case 'review':
        return <Star className="w-4 h-4" />
      case 'milestone':
      case 'system':
        return <Trophy className="w-4 h-4" />
      default:
        return <Bell className="w-4 h-4" />
    }
  }

  const getActivityColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'gift_sent':
      case 'gift_received':
        return 'text-green-600'
      case 'achievement':
        return 'text-yellow-600'
      case 'social_interaction':
        return 'text-blue-600'
      case 'review':
        return 'text-purple-600'
      case 'milestone':
      case 'system':
        return 'text-orange-600'
      default:
        return 'text-gray-600'
    }
  }

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <Card className={`w-full ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Activity Feed</CardTitle>
          <div className="flex items-center gap-2">
            {showNotifications && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className="p-2"
              >
                {notificationsEnabled ? (
                  <Bell className="w-4 h-4" />
                ) : (
                  <BellOff className="w-4 h-4" />
                )}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={refreshActivities}
              disabled={isRefreshing}
              className="p-2"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>Last updated: {formatTimeAgo(lastUpdate)}</span>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {showFilters && (
          <div className="px-6 pb-4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="gifts">Gifts</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="social">Social</TabsTrigger>
                <TabsTrigger value="milestones">Milestones</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        )}
        
        <div className="max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <RefreshCw className="w-6 h-6 animate-spin" />
              <span className="ml-2">Loading activities...</span>
            </div>
          ) : filteredActivities.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
              <Bell className="w-8 h-8 mb-2" />
              <p>No activities to show</p>
            </div>
          ) : (
            <AnimatePresence>
              {filteredActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="border-b border-border last:border-b-0"
                >
                  <div className="flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={activity.userAvatar} alt={activity.userName} />
                      <AvatarFallback>{activity.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`${getActivityColor(activity.type)}`}>
                          {getActivityIcon(activity.type)}
                        </div>
                        <span className="font-medium text-sm">{activity.title}</span>
                        <Badge variant="secondary" className="text-xs">
                          {activity.priority}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        <span className="font-medium">{activity.userName}</span> {activity.description}
                      </p>
                      
                      {activity.metadata && (
                        <div className="flex items-center gap-2 mb-2">
                          {activity.metadata.giftName && (
                            <Badge variant="outline" className="text-xs">
                              {activity.metadata.giftName}
                            </Badge>
                          )}
                          {activity.metadata.amount && (
                            <Badge variant="outline" className="text-xs">
                              ${activity.metadata.amount}
                            </Badge>
                          )}
                          {activity.metadata.rating && (
                            <div className="flex items-center gap-1">
                              {Array.from({ length: activity.metadata.rating }).map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {formatTimeAgo(activity.timestamp)}
                        </span>
                        
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="h-6 px-2">
                            <Heart className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 px-2">
                            <MessageCircle className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 px-2">
                            <Share2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default ActivityFeed