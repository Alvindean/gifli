"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Activity, 
  Zap, 
  Users, 
  Bell, 
  Server, 
  Database,
  Wifi,
  BarChart3,
  Settings,
  RefreshCw
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import ActivityFeed from '@/components/realtime/activity-feed'
import NotificationCenter from '@/components/realtime/notification-center'
import StatusIndicator from '@/components/realtime/status-indicator'
import { wsManager } from '@/lib/websocket'
import { getCacheManager } from '@/lib/cache'
import { getNotificationManager, createNotificationManager } from '@/lib/notifications'
import { createCacheManager } from '@/lib/cache'

interface RealtimeStats {
  activeConnections: number
  messagesPerSecond: number
  averageLatency: number
  uptime: number
  totalMessages: number
  errorRate: number
}

interface SystemMetrics {
  cpu: number
  memory: number
  network: number
  storage: number
}

const RealtimePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [realtimeStats, setRealtimeStats] = useState<RealtimeStats>({
    activeConnections: 0,
    messagesPerSecond: 0,
    averageLatency: 0,
    uptime: 0,
    totalMessages: 0,
    errorRate: 0
  })
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    cpu: 0,
    memory: 0,
    network: 0,
    storage: 0
  })
  const [isInitialized, setIsInitialized] = useState(false)
  const [connectionState, setConnectionState] = useState('disconnected')

  // Initialize real-time systems
  useEffect(() => {
    const initializeSystems = async () => {
      try {
        // Initialize cache manager
        createCacheManager({
          maxSize: 1000,
          defaultTTL: 5 * 60 * 1000, // 5 minutes
          enablePersistence: true,
          debug: true
        })

        // Initialize notification manager
        createNotificationManager({
          maxNotifications: 100,
          enableSound: true,
          enableDesktop: true,
          position: 'top-right'
        })

        // Connect WebSocket
        await wsManager.connect()
        
        setIsInitialized(true)
      } catch (error) {
        console.error('Failed to initialize real-time systems:', error)
      }
    }

    initializeSystems()

    return () => {
      wsManager.disconnect()
    }
  }, [])

  // Monitor connection state
  useEffect(() => {
    const handleConnectionChange = (state: string) => {
      setConnectionState(state)
    }

    wsManager.on('connectionStateChange', handleConnectionChange)
    setConnectionState(wsManager.getConnectionState())

    return () => {
      wsManager.off('connectionStateChange', handleConnectionChange)
    }
  }, [])

  // Simulate real-time stats updates
  useEffect(() => {
    if (!isInitialized) return

    const updateStats = () => {
      setRealtimeStats({
        activeConnections: Math.floor(Math.random() * 1000) + 500,
        messagesPerSecond: Math.floor(Math.random() * 100) + 20,
        averageLatency: Math.floor(Math.random() * 50) + 10,
        uptime: 99.9,
        totalMessages: Math.floor(Math.random() * 10000) + 50000,
        errorRate: Math.random() * 0.5
      })

      setSystemMetrics({
        cpu: Math.floor(Math.random() * 30) + 20,
        memory: Math.floor(Math.random() * 40) + 30,
        network: Math.floor(Math.random() * 20) + 10,
        storage: Math.floor(Math.random() * 15) + 45
      })
    }

    updateStats()
    const interval = setInterval(updateStats, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [isInitialized])

  // Simulate real-time events
  useEffect(() => {
    if (!isInitialized) return

    const simulateEvents = () => {
      const events = [
        {
          type: 'gift_activity',
          data: {
            id: `gift_${Date.now()}`,
            type: 'gift_sent',
            userId: 'user1',
            userName: 'Alice Johnson',
            title: 'Gift Sent',
            description: 'Sent a Smart Watch to Bob',
            timestamp: Date.now(),
            category: 'gifts',
            priority: 'medium'
          }
        },
        {
          type: 'social_activity',
          data: {
            id: `social_${Date.now()}`,
            type: 'social_interaction',
            userId: 'user2',
            userName: 'Bob Smith',
            title: 'New Review',
            description: 'Left a 5-star review for Wireless Headphones',
            timestamp: Date.now(),
            category: 'reviews',
            priority: 'low'
          }
        },
        {
          type: 'achievement_unlocked',
          data: {
            id: `achievement_${Date.now()}`,
            type: 'achievement',
            userId: 'user3',
            userName: 'Carol Davis',
            title: 'Achievement Unlocked',
            description: 'Earned the "Social Butterfly" badge',
            timestamp: Date.now(),
            category: 'achievements',
            priority: 'high'
          }
        }
      ]

      const randomEvent = events[Math.floor(Math.random() * events.length)]
      wsManager.emit(randomEvent.type, randomEvent.data)
    }

    const interval = setInterval(simulateEvents, 10000) // Simulate event every 10 seconds

    return () => clearInterval(interval)
  }, [isInitialized])

  const getConnectionStatusColor = () => {
    switch (connectionState) {
      case 'connected':
        return 'text-green-600'
      case 'connecting':
      case 'reconnecting':
        return 'text-yellow-600'
      case 'disconnected':
      case 'error':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const getMetricColor = (value: number, thresholds: { warning: number; critical: number }) => {
    if (value >= thresholds.critical) return 'text-red-600'
    if (value >= thresholds.warning) return 'text-yellow-600'
    return 'text-green-600'
  }

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Initializing Real-time Systems</h2>
          <p className="text-muted-foreground">Setting up WebSocket connections and caching...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Zap className="w-6 h-6" />
                Real-time Dashboard
              </h1>
              <p className="text-muted-foreground mt-1">
                Monitor live activity, notifications, and system performance
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 ${getConnectionStatusColor()}`}>
                <Wifi className="w-4 h-4" />
                <span className="font-medium capitalize">{connectionState}</span>
              </div>
              <NotificationCenter />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity Feed</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="system">System Health</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Connections</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{realtimeStats.activeConnections.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">
                      +12% from last hour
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
                    <CardTitle className="text-sm font-medium">Messages/sec</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{realtimeStats.messagesPerSecond}</div>
                    <p className="text-xs text-muted-foreground">
                      Real-time throughput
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
                    <CardTitle className="text-sm font-medium">Avg Latency</CardTitle>
                    <Zap className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{realtimeStats.averageLatency}ms</div>
                    <p className="text-xs text-muted-foreground">
                      -5ms from average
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
                    <CardTitle className="text-sm font-medium">Uptime</CardTitle>
                    <Server className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{realtimeStats.uptime}%</div>
                    <p className="text-xs text-muted-foreground">
                      Last 30 days
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* System Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    System Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">CPU Usage</span>
                      <span className={`text-sm font-medium ${getMetricColor(systemMetrics.cpu, { warning: 70, critical: 90 })}`}>
                        {systemMetrics.cpu}%
                      </span>
                    </div>
                    <Progress value={systemMetrics.cpu} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Memory Usage</span>
                      <span className={`text-sm font-medium ${getMetricColor(systemMetrics.memory, { warning: 80, critical: 95 })}`}>
                        {systemMetrics.memory}%
                      </span>
                    </div>
                    <Progress value={systemMetrics.memory} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Network I/O</span>
                      <span className={`text-sm font-medium ${getMetricColor(systemMetrics.network, { warning: 80, critical: 95 })}`}>
                        {systemMetrics.network}%
                      </span>
                    </div>
                    <Progress value={systemMetrics.network} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Storage</span>
                      <span className={`text-sm font-medium ${getMetricColor(systemMetrics.storage, { warning: 80, critical: 95 })}`}>
                        {systemMetrics.storage}%
                      </span>
                    </div>
                    <Progress value={systemMetrics.storage} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ActivityFeed 
                    maxItems={5} 
                    showFilters={false} 
                    showNotifications={false}
                    autoRefresh={true}
                    refreshInterval={15000}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <ActivityFeed 
              maxItems={50}
              showFilters={true}
              showNotifications={true}
              autoRefresh={true}
              refreshInterval={30000}
            />
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notification Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Bell className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">Notification Center</h3>
                  <p className="text-muted-foreground mb-4">
                    Use the notification bell in the header to view and manage your notifications.
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <Badge variant="outline">Real-time Updates</Badge>
                    <Badge variant="outline">Desktop Notifications</Badge>
                    <Badge variant="outline">Sound Alerts</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Server className="w-5 h-5" />
                    System Health Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <StatusIndicator 
                    showDetails={true}
                    showSystemHealth={true}
                    position="relative"
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5" />
                      Cache Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Hit Rate</span>
                        <Badge variant="outline">85.2%</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Cache Size</span>
                        <Badge variant="outline">247 items</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Memory Usage</span>
                        <Badge variant="outline">12.4 MB</Badge>
                      </div>
                      <Button variant="outline" size="sm" className="w-full">
                        Clear Cache
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wifi className="w-5 h-5" />
                      WebSocket Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Connection State</span>
                        <Badge variant={connectionState === 'connected' ? 'default' : 'destructive'}>
                          {connectionState}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Messages Sent</span>
                        <Badge variant="outline">{realtimeStats.totalMessages.toLocaleString()}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Error Rate</span>
                        <Badge variant="outline">{realtimeStats.errorRate.toFixed(2)}%</Badge>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => wsManager.reconnect()}
                        disabled={connectionState === 'connected'}
                      >
                        Reconnect
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Status Indicator */}
      <StatusIndicator showDetails={true} showSystemHealth={true} />
    </div>
  )
}

export default RealtimePage