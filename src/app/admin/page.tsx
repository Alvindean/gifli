"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { AISystemMonitor } from '@/components/admin/ai-system-monitor'
import { UserManagement } from '@/components/admin/user-management'
import { BusinessAnalytics } from '@/components/admin/business-analytics'
import { 
  Activity,
  Users,
  Gift,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Database,
  Server,
  Cpu,
  MemoryStick,
  HardDrive,
  Wifi,
  Shield,
  Bot,
  Brain,
  Zap,
  Eye,
  Settings,
  RefreshCw,
  Download,
  Upload,
  DollarSign,
  ShoppingCart,
  Star,
  MessageSquare
} from 'lucide-react'

interface SystemMetrics {
  cpuUsage: number
  memoryUsage: number
  diskUsage: number
  networkLatency: number
  activeConnections: number
  requestsPerMinute: number
}

interface AISystemStatus {
  id: string
  name: string
  status: 'healthy' | 'warning' | 'error' | 'maintenance'
  uptime: string
  lastUpdate: string
  performance: number
  requests: number
  errors: number
}

interface UserMetrics {
  totalUsers: number
  activeUsers: number
  newUsers: number
  retentionRate: number
  avgSessionTime: string
  bounceRate: number
}

interface BusinessMetrics {
  totalRevenue: number
  ordersToday: number
  conversionRate: number
  avgOrderValue: number
  topProducts: Array<{ name: string; sales: number }>
  customerSatisfaction: number
}

interface RecentActivity {
  id: string
  type: 'user' | 'order' | 'system' | 'ai' | 'error'
  title: string
  description: string
  timestamp: string
  severity?: 'low' | 'medium' | 'high' | 'critical'
}

const mockSystemMetrics: SystemMetrics = {
  cpuUsage: 45,
  memoryUsage: 68,
  diskUsage: 32,
  networkLatency: 23,
  activeConnections: 1247,
  requestsPerMinute: 3420
}

const mockAISystemStatus: AISystemStatus[] = [
  {
    id: '1',
    name: 'Cross-Platform Behavioral Sync',
    status: 'healthy',
    uptime: '99.8%',
    lastUpdate: '2 minutes ago',
    performance: 94,
    requests: 15420,
    errors: 3
  },
  {
    id: '2',
    name: 'Social Graph Intelligence',
    status: 'healthy',
    uptime: '99.9%',
    lastUpdate: '1 minute ago',
    performance: 97,
    requests: 8930,
    errors: 1
  },
  {
    id: '3',
    name: 'Contextual AI Assistant',
    status: 'warning',
    uptime: '98.2%',
    lastUpdate: '5 minutes ago',
    performance: 87,
    requests: 12340,
    errors: 12
  },
  {
    id: '4',
    name: 'GiftBot NLP Engine',
    status: 'healthy',
    uptime: '99.5%',
    lastUpdate: '3 minutes ago',
    performance: 92,
    requests: 6780,
    errors: 2
  }
]

const mockUserMetrics: UserMetrics = {
  totalUsers: 45230,
  activeUsers: 3420,
  newUsers: 234,
  retentionRate: 78.5,
  avgSessionTime: '12m 34s',
  bounceRate: 23.4
}

const mockBusinessMetrics: BusinessMetrics = {
  totalRevenue: 125430,
  ordersToday: 89,
  conversionRate: 3.2,
  avgOrderValue: 67.50,
  topProducts: [
    { name: 'Smart Watch Pro', sales: 45 },
    { name: 'Wireless Earbuds', sales: 38 },
    { name: 'Coffee Subscription', sales: 32 }
  ],
  customerSatisfaction: 4.7
}

const mockRecentActivity: RecentActivity[] = [
  {
    id: '1',
    type: 'ai',
    title: 'AI Model Updated',
    description: 'Contextual AI Assistant model retrained with new data',
    timestamp: '5 minutes ago',
    severity: 'medium'
  },
  {
    id: '2',
    type: 'order',
    title: 'Large Order Processed',
    description: 'Order #12345 for $450 completed successfully',
    timestamp: '8 minutes ago',
    severity: 'low'
  },
  {
    id: '3',
    type: 'system',
    title: 'Database Backup',
    description: 'Scheduled backup completed successfully',
    timestamp: '15 minutes ago',
    severity: 'low'
  },
  {
    id: '4',
    type: 'error',
    title: 'API Rate Limit Warning',
    description: 'Third-party API approaching rate limit threshold',
    timestamp: '22 minutes ago',
    severity: 'medium'
  },
  {
    id: '5',
    type: 'user',
    title: 'User Registration Spike',
    description: '50+ new users registered in the last hour',
    timestamp: '35 minutes ago',
    severity: 'low'
  }
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLastRefresh(new Date())
    setIsRefreshing(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-600 bg-green-100'
      case 'warning':
        return 'text-yellow-600 bg-yellow-100'
      case 'error':
        return 'text-red-600 bg-red-100'
      case 'maintenance':
        return 'text-blue-600 bg-blue-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-4 w-4" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4" />
      case 'error':
        return <XCircle className="h-4 w-4" />
      case 'maintenance':
        return <Settings className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user':
        return <Users className="h-4 w-4" />
      case 'order':
        return <ShoppingCart className="h-4 w-4" />
      case 'system':
        return <Server className="h-4 w-4" />
      case 'ai':
        return <Bot className="h-4 w-4" />
      case 'error':
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 bg-red-100'
      case 'high':
        return 'text-orange-600 bg-orange-100'
      case 'medium':
        return 'text-yellow-600 bg-yellow-100'
      case 'low':
        return 'text-green-600 bg-green-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor system health, AI performance, and business metrics
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </div>
          <Button 
            onClick={handleRefresh} 
            disabled={isRefreshing}
            size="sm"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* System Status Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Healthy</div>
            <p className="text-xs text-muted-foreground">
              All systems operational
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockUserMetrics.activeUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{mockUserMetrics.newUsers} new today
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue Today</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${mockBusinessMetrics.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {mockBusinessMetrics.ordersToday} orders processed
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Performance</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.5%</div>
            <p className="text-xs text-muted-foreground">
              Average across all AI systems
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="ai-systems">AI Systems</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* System Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="h-5 w-5" />
                System Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">CPU Usage</span>
                    <span className="text-sm text-muted-foreground">{mockSystemMetrics.cpuUsage}%</span>
                  </div>
                  <Progress value={mockSystemMetrics.cpuUsage} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Memory Usage</span>
                    <span className="text-sm text-muted-foreground">{mockSystemMetrics.memoryUsage}%</span>
                  </div>
                  <Progress value={mockSystemMetrics.memoryUsage} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Disk Usage</span>
                    <span className="text-sm text-muted-foreground">{mockSystemMetrics.diskUsage}%</span>
                  </div>
                  <Progress value={mockSystemMetrics.diskUsage} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Systems Quick Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                AI Systems Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {mockAISystemStatus.map((system) => (
                  <div key={system.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center ${getStatusColor(system.status)}`}>
                        {getStatusIcon(system.status)}
                      </div>
                      <div>
                        <div className="font-medium">{system.name}</div>
                        <div className="text-sm text-muted-foreground">Uptime: {system.uptime}</div>
                      </div>
                    </div>
                    <Badge variant={system.status === 'healthy' ? 'default' : 'destructive'}>
                      {system.performance}%
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Systems Tab */}
        <TabsContent value="ai-systems" className="space-y-6">
          <AISystemMonitor />
        </TabsContent>



        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <UserManagement />
        </TabsContent>

        {/* Business Tab */}
        <TabsContent value="business" className="space-y-6">
          <BusinessAnalytics />
        </TabsContent>


      </Tabs>
    </div>
  )
}