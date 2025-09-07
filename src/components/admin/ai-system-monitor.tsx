"use client"

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Bot,
  Brain,
  Zap,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Settings,
  RefreshCw,
  Play,
  Pause,
  Square,
  Database,
  Cpu,
  MemoryStick,
  Network,
  Eye,
  Target,
  Gauge
} from 'lucide-react'

interface AISystem {
  id: string
  name: string
  description: string
  status: 'healthy' | 'warning' | 'error' | 'maintenance' | 'offline'
  uptime: number
  performance: number
  accuracy: number
  responseTime: number
  requestsPerHour: number
  errorRate: number
  lastUpdate: string
  version: string
  resources: {
    cpu: number
    memory: number
    storage: number
  }
  metrics: {
    totalRequests: number
    successfulRequests: number
    failedRequests: number
    avgResponseTime: number
  }
}

interface PerformanceMetric {
  timestamp: string
  value: number
  system: string
}

interface SystemAlert {
  id: string
  system: string
  type: 'performance' | 'error' | 'resource' | 'maintenance'
  severity: 'low' | 'medium' | 'high' | 'critical'
  message: string
  timestamp: string
  resolved: boolean
}

const mockAISystems: AISystem[] = [
  {
    id: 'behavioral-sync',
    name: 'Cross-Platform Behavioral Sync',
    description: 'Synchronizes user behavior patterns across different platforms and devices',
    status: 'healthy',
    uptime: 99.8,
    performance: 94,
    accuracy: 96.2,
    responseTime: 120,
    requestsPerHour: 15420,
    errorRate: 0.02,
    lastUpdate: '2 minutes ago',
    version: 'v2.1.3',
    resources: {
      cpu: 45,
      memory: 68,
      storage: 32
    },
    metrics: {
      totalRequests: 1547230,
      successfulRequests: 1546920,
      failedRequests: 310,
      avgResponseTime: 118
    }
  },
  {
    id: 'social-graph',
    name: 'Social Graph Intelligence',
    description: 'Analyzes social connections and relationships for personalized recommendations',
    status: 'healthy',
    uptime: 99.9,
    performance: 97,
    accuracy: 94.8,
    responseTime: 95,
    requestsPerHour: 8930,
    errorRate: 0.01,
    lastUpdate: '1 minute ago',
    version: 'v1.8.2',
    resources: {
      cpu: 38,
      memory: 52,
      storage: 28
    },
    metrics: {
      totalRequests: 892340,
      successfulRequests: 892251,
      failedRequests: 89,
      avgResponseTime: 92
    }
  },
  {
    id: 'contextual-assistant',
    name: 'Contextual AI Assistant',
    description: 'Provides intelligent assistance based on user context and preferences',
    status: 'warning',
    uptime: 98.2,
    performance: 87,
    accuracy: 91.5,
    responseTime: 180,
    requestsPerHour: 12340,
    errorRate: 0.08,
    lastUpdate: '5 minutes ago',
    version: 'v3.0.1',
    resources: {
      cpu: 72,
      memory: 84,
      storage: 45
    },
    metrics: {
      totalRequests: 1234560,
      successfulRequests: 1233572,
      failedRequests: 988,
      avgResponseTime: 175
    }
  },
  {
    id: 'giftbot-nlp',
    name: 'GiftBot NLP Engine',
    description: 'Natural language processing for chat interactions and gift recommendations',
    status: 'healthy',
    uptime: 99.5,
    performance: 92,
    accuracy: 93.7,
    responseTime: 140,
    requestsPerHour: 6780,
    errorRate: 0.03,
    lastUpdate: '3 minutes ago',
    version: 'v2.5.0',
    resources: {
      cpu: 55,
      memory: 61,
      storage: 38
    },
    metrics: {
      totalRequests: 678450,
      successfulRequests: 678246,
      failedRequests: 204,
      avgResponseTime: 138
    }
  }
]

const mockAlerts: SystemAlert[] = [
  {
    id: '1',
    system: 'Contextual AI Assistant',
    type: 'performance',
    severity: 'medium',
    message: 'Response time increased by 15% in the last hour',
    timestamp: '5 minutes ago',
    resolved: false
  },
  {
    id: '2',
    system: 'Cross-Platform Behavioral Sync',
    type: 'resource',
    severity: 'low',
    message: 'Memory usage approaching 70% threshold',
    timestamp: '12 minutes ago',
    resolved: false
  },
  {
    id: '3',
    system: 'GiftBot NLP Engine',
    type: 'maintenance',
    severity: 'low',
    message: 'Scheduled model update completed successfully',
    timestamp: '1 hour ago',
    resolved: true
  }
]

export function AISystemMonitor() {
  const [selectedSystem, setSelectedSystem] = useState<string>('behavioral-sync')
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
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
      case 'offline':
        return 'text-gray-600 bg-gray-100'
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
      case 'offline':
        return <Square className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 bg-red-100 border-red-200'
      case 'high':
        return 'text-orange-600 bg-orange-100 border-orange-200'
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 border-yellow-200'
      case 'low':
        return 'text-green-600 bg-green-100 border-green-200'
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200'
    }
  }

  const selectedSystemData = mockAISystems.find(system => system.id === selectedSystem)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Bot className="h-6 w-6" />
            AI System Monitor
          </h2>
          <p className="text-muted-foreground">
            Real-time monitoring and performance analytics for AI systems
          </p>
        </div>
        <Button onClick={handleRefresh} disabled={isRefreshing} size="sm">
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* System Overview Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockAISystems.map((system) => (
          <motion.div
            key={system.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card 
              className={`cursor-pointer transition-all ${selectedSystem === system.id ? 'ring-2 ring-primary' : ''}`}
              onClick={() => setSelectedSystem(system.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center ${getStatusColor(system.status)}`}>
                    {getStatusIcon(system.status)}
                  </div>
                  <Badge variant={system.status === 'healthy' ? 'default' : 'destructive'}>
                    {system.performance}%
                  </Badge>
                </div>
                <CardTitle className="text-sm">{system.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Uptime</span>
                    <span>{system.uptime}%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Response</span>
                    <span>{system.responseTime}ms</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Requests/hr</span>
                    <span>{system.requestsPerHour.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Detailed System View */}
      {selectedSystemData && (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
              <TabsTrigger value="logs">Logs</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{selectedSystemData.version}</Badge>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center ${getStatusColor(selectedSystemData.status)}`}>
                {getStatusIcon(selectedSystemData.status)}
              </div>
            </div>
          </div>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  {selectedSystemData.name}
                </CardTitle>
                <CardDescription>{selectedSystemData.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Performance Score</div>
                    <div className="text-2xl font-bold">{selectedSystemData.performance}%</div>
                    <Progress value={selectedSystemData.performance} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Accuracy</div>
                    <div className="text-2xl font-bold">{selectedSystemData.accuracy}%</div>
                    <Progress value={selectedSystemData.accuracy} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Uptime</div>
                    <div className="text-2xl font-bold">{selectedSystemData.uptime}%</div>
                    <Progress value={selectedSystemData.uptime} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Error Rate</div>
                    <div className="text-2xl font-bold">{selectedSystemData.errorRate}%</div>
                    <Progress value={selectedSystemData.errorRate * 50} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Request Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Total Requests</span>
                    <span className="text-sm">{selectedSystemData.metrics.totalRequests.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Successful</span>
                    <span className="text-sm text-green-600">{selectedSystemData.metrics.successfulRequests.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Failed</span>
                    <span className="text-sm text-red-600">{selectedSystemData.metrics.failedRequests.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Avg Response Time</span>
                    <span className="text-sm">{selectedSystemData.metrics.avgResponseTime}ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Requests/Hour</span>
                    <span className="text-sm">{selectedSystemData.requestsPerHour.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Gauge className="h-5 w-5" />
                    System Health
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Status</span>
                    <Badge variant={selectedSystemData.status === 'healthy' ? 'default' : 'destructive'}>
                      {selectedSystemData.status.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Last Update</span>
                    <span className="text-sm">{selectedSystemData.lastUpdate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Version</span>
                    <span className="text-sm">{selectedSystemData.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Current Response Time</span>
                    <span className="text-sm">{selectedSystemData.responseTime}ms</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Performance Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Response Time Trend</span>
                        <span className="text-sm text-green-600 flex items-center gap-1">
                          <TrendingDown className="h-3 w-3" />
                          -5ms (24h)
                        </span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Accuracy Trend</span>
                        <span className="text-sm text-green-600 flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          +1.2% (24h)
                        </span>
                      </div>
                      <Progress value={selectedSystemData.accuracy} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Throughput Trend</span>
                        <span className="text-sm text-green-600 flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          +8% (24h)
                        </span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Peak Performance</span>
                      <span className="text-sm">98.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Average Performance</span>
                      <span className="text-sm">{selectedSystemData.performance}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Minimum Performance</span>
                      <span className="text-sm">82.1%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Performance Variance</span>
                      <span className="text-sm">±3.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">SLA Compliance</span>
                      <span className="text-sm text-green-600">99.2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5" />
                    CPU Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">{selectedSystemData.resources.cpu}%</div>
                      <Progress value={selectedSystemData.resources.cpu} className="h-3 mt-2" />
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current</span>
                        <span>{selectedSystemData.resources.cpu}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Average (24h)</span>
                        <span>42%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Peak (24h)</span>
                        <span>78%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MemoryStick className="h-5 w-5" />
                    Memory Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">{selectedSystemData.resources.memory}%</div>
                      <Progress value={selectedSystemData.resources.memory} className="h-3 mt-2" />
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current</span>
                        <span>{selectedSystemData.resources.memory}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Average (24h)</span>
                        <span>58%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Peak (24h)</span>
                        <span>89%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    Storage Usage
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">{selectedSystemData.resources.storage}%</div>
                      <Progress value={selectedSystemData.resources.storage} className="h-3 mt-2" />
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Current</span>
                        <span>{selectedSystemData.resources.storage}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Average (24h)</span>
                        <span>28%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Growth Rate</span>
                        <span>+2.1%/day</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Logs Tab */}
          <TabsContent value="logs" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  System Logs
                </CardTitle>
                <CardDescription>
                  Recent activity and events for {selectedSystemData.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 font-mono text-sm">
                  <div className="p-2 bg-muted rounded text-xs">
                    <span className="text-muted-foreground">[2024-01-15 14:32:15]</span> INFO: Model inference completed successfully (response_time: {selectedSystemData.responseTime}ms)
                  </div>
                  <div className="p-2 bg-muted rounded text-xs">
                    <span className="text-muted-foreground">[2024-01-15 14:31:45]</span> DEBUG: Cache hit ratio: 87.3%
                  </div>
                  <div className="p-2 bg-yellow-50 rounded text-xs">
                    <span className="text-muted-foreground">[2024-01-15 14:30:22]</span> WARN: Memory usage approaching threshold (current: {selectedSystemData.resources.memory}%)
                  </div>
                  <div className="p-2 bg-muted rounded text-xs">
                    <span className="text-muted-foreground">[2024-01-15 14:29:18]</span> INFO: Batch processing completed (processed: 1,247 requests)
                  </div>
                  <div className="p-2 bg-muted rounded text-xs">
                    <span className="text-muted-foreground">[2024-01-15 14:28:55]</span> INFO: Health check passed
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {/* System Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            System Alerts
          </CardTitle>
          <CardDescription>
            Active alerts and notifications across all AI systems
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAlerts.map((alert) => (
              <div 
                key={alert.id} 
                className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)} ${alert.resolved ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-4 w-4" />
                    <div>
                      <div className="font-medium">{alert.system}</div>
                      <div className="text-sm">{alert.message}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={alert.resolved ? 'secondary' : 'destructive'}>
                      {alert.severity.toUpperCase()}
                    </Badge>
                    <div className="text-xs text-muted-foreground mt-1">{alert.timestamp}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}