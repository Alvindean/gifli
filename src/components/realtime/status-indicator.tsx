"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Wifi, 
  WifiOff, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Zap,
  Server,
  Database,
  Globe,
  Shield
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { wsManager, ConnectionState } from '@/lib/websocket'
import { getCacheManager } from '@/lib/cache'
import { getNotificationManager } from '@/lib/notifications'

interface SystemStatus {
  service: string
  status: 'online' | 'offline' | 'degraded' | 'maintenance'
  responseTime: number
  uptime: number
  lastCheck: number
  message?: string
}

interface StatusIndicatorProps {
  showDetails?: boolean
  showSystemHealth?: boolean
  position?: 'fixed' | 'relative'
  className?: string
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  showDetails = true,
  showSystemHealth = true,
  position = 'fixed',
  className = ''
}) => {
  const [connectionState, setConnectionState] = useState<ConnectionState>('disconnected')
  const [isReconnecting, setIsReconnecting] = useState(false)
  const [lastPing, setLastPing] = useState<number>(0)
  const [systemStatus, setSystemStatus] = useState<SystemStatus[]>([])
  const [showDetails_, setShowDetails] = useState(false)
  const [cacheStats, setCacheStats] = useState({
    hits: 0,
    misses: 0,
    hitRate: 0,
    size: 0
  })
  const [notificationStats, setNotificationStats] = useState({
    total: 0,
    unread: 0
  })

  const cacheManager = getCacheManager()
  const notificationManager = getNotificationManager()

  // Mock system status data
  const mockSystemStatus: SystemStatus[] = [
    {
      service: 'API Gateway',
      status: 'online',
      responseTime: 45,
      uptime: 99.9,
      lastCheck: Date.now() - 30000
    },
    {
      service: 'Database',
      status: 'online',
      responseTime: 12,
      uptime: 99.8,
      lastCheck: Date.now() - 15000
    },
    {
      service: 'AI Services',
      status: 'online',
      responseTime: 120,
      uptime: 98.5,
      lastCheck: Date.now() - 45000
    },
    {
      service: 'Cache Layer',
      status: 'online',
      responseTime: 8,
      uptime: 99.9,
      lastCheck: Date.now() - 20000
    },
    {
      service: 'CDN',
      status: 'online',
      responseTime: 25,
      uptime: 99.7,
      lastCheck: Date.now() - 10000
    }
  ]

  // Monitor WebSocket connection
  useEffect(() => {
    const handleConnectionChange = (state: ConnectionState) => {
      setConnectionState(state)
      setIsReconnecting(state === 'reconnecting')
    }

    const handlePing = (latency: number) => {
      setLastPing(latency)
    }

    wsManager.on('connectionStateChange', handleConnectionChange)
    wsManager.on('ping', handlePing)

    // Initial state
    setConnectionState(wsManager.getConnectionState())

    return () => {
      wsManager.off('connectionStateChange', handleConnectionChange)
      wsManager.off('ping', handlePing)
    }
  }, [])

  // Update cache stats
  useEffect(() => {
    if (!cacheManager) return

    const updateCacheStats = () => {
      const stats = cacheManager.getStats()
      setCacheStats({
        hits: stats.hits,
        misses: stats.misses,
        hitRate: stats.hitRate,
        size: stats.size
      })
    }

    const handleCacheEvent = () => updateCacheStats()

    cacheManager.on('set', handleCacheEvent)
    cacheManager.on('delete', handleCacheEvent)
    cacheManager.on('clear', handleCacheEvent)

    // Initial stats
    updateCacheStats()

    return () => {
      cacheManager.off('set', handleCacheEvent)
      cacheManager.off('delete', handleCacheEvent)
      cacheManager.off('clear', handleCacheEvent)
    }
  }, [cacheManager])

  // Update notification stats
  useEffect(() => {
    if (!notificationManager) return

    const updateNotificationStats = () => {
      const stats = notificationManager.getStats()
      setNotificationStats({
        total: stats.total,
        unread: stats.unread
      })
    }

    const handleNotificationEvent = () => updateNotificationStats()

    notificationManager.on('added', handleNotificationEvent)
    notificationManager.on('read', handleNotificationEvent)
    notificationManager.on('removed', handleNotificationEvent)

    // Initial stats
    updateNotificationStats()

    return () => {
      notificationManager.off('added', handleNotificationEvent)
      notificationManager.off('read', handleNotificationEvent)
      notificationManager.off('removed', handleNotificationEvent)
    }
  }, [notificationManager])

  // Update system status periodically
  useEffect(() => {
    const updateSystemStatus = () => {
      // In a real app, this would fetch from an API
      setSystemStatus(mockSystemStatus)
    }

    updateSystemStatus()
    const interval = setInterval(updateSystemStatus, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const getConnectionIcon = () => {
    switch (connectionState) {
      case 'connected':
        return <Wifi className="w-4 h-4" />
      case 'connecting':
      case 'reconnecting':
        return <Activity className="w-4 h-4 animate-pulse" />
      case 'disconnected':
      case 'error':
        return <WifiOff className="w-4 h-4" />
      default:
        return <WifiOff className="w-4 h-4" />
    }
  }

  const getConnectionColor = () => {
    switch (connectionState) {
      case 'connected':
        return 'text-green-600 bg-green-50'
      case 'connecting':
      case 'reconnecting':
        return 'text-yellow-600 bg-yellow-50'
      case 'disconnected':
      case 'error':
        return 'text-red-600 bg-red-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  const getConnectionText = () => {
    switch (connectionState) {
      case 'connected':
        return 'Connected'
      case 'connecting':
        return 'Connecting...'
      case 'reconnecting':
        return 'Reconnecting...'
      case 'disconnected':
        return 'Disconnected'
      case 'error':
        return 'Connection Error'
      default:
        return 'Unknown'
    }
  }

  const getStatusIcon = (status: SystemStatus['status']) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'degraded':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case 'offline':
        return <XCircle className="w-4 h-4 text-red-600" />
      case 'maintenance':
        return <Clock className="w-4 h-4 text-blue-600" />
      default:
        return <XCircle className="w-4 h-4 text-gray-600" />
    }
  }

  const getServiceIcon = (service: string) => {
    switch (service.toLowerCase()) {
      case 'api gateway':
        return <Globe className="w-4 h-4" />
      case 'database':
        return <Database className="w-4 h-4" />
      case 'ai services':
        return <Zap className="w-4 h-4" />
      case 'cache layer':
        return <Server className="w-4 h-4" />
      case 'cdn':
        return <Shield className="w-4 h-4" />
      default:
        return <Server className="w-4 h-4" />
    }
  }

  const formatUptime = (uptime: number) => {
    return `${uptime.toFixed(1)}%`
  }

  const formatResponseTime = (time: number) => {
    return `${time}ms`
  }

  const formatTimeAgo = (timestamp: number) => {
    const diff = Date.now() - timestamp
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    
    if (seconds < 60) return `${seconds}s ago`
    if (minutes < 60) return `${minutes}m ago`
    return `${Math.floor(minutes / 60)}h ago`
  }

  const overallHealth = systemStatus.every(s => s.status === 'online') ? 'healthy' : 
                      systemStatus.some(s => s.status === 'offline') ? 'critical' : 'degraded'

  const StatusBadge = () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`flex items-center gap-2 px-3 py-1 rounded-full cursor-pointer transition-colors ${
              getConnectionColor()
            }`}
            onClick={() => showDetails && setShowDetails(!showDetails_)}
          >
            {getConnectionIcon()}
            <span className="text-sm font-medium">{getConnectionText()}</span>
            {lastPing > 0 && connectionState === 'connected' && (
              <Badge variant="secondary" className="text-xs">
                {lastPing}ms
              </Badge>
            )}
          </motion.div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Real-time connection status</p>
          {lastPing > 0 && <p>Latency: {lastPing}ms</p>}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )

  if (!showDetails) {
    return (
      <div className={`${position === 'fixed' ? 'fixed bottom-4 right-4 z-50' : ''} ${className}`}>
        <StatusBadge />
      </div>
    )
  }

  return (
    <div className={`${position === 'fixed' ? 'fixed bottom-4 right-4 z-50' : ''} ${className}`}>
      <Popover open={showDetails_} onOpenChange={setShowDetails}>
        <PopoverTrigger asChild>
          <div>
            <StatusBadge />
          </div>
        </PopoverTrigger>
        
        <PopoverContent className="w-96 p-0" align="end">
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5" />
                System Status
              </CardTitle>
              
              <div className="flex items-center gap-2">
                <Badge 
                  variant={overallHealth === 'healthy' ? 'default' : 
                          overallHealth === 'critical' ? 'destructive' : 'secondary'}
                >
                  {overallHealth === 'healthy' ? 'All Systems Operational' :
                   overallHealth === 'critical' ? 'Service Disruption' : 'Degraded Performance'}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Connection Status */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Real-time Connection</h4>
                <div className={`flex items-center gap-3 p-3 rounded-lg ${getConnectionColor()}`}>
                  {getConnectionIcon()}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{getConnectionText()}</span>
                      {lastPing > 0 && connectionState === 'connected' && (
                        <Badge variant="secondary">{lastPing}ms</Badge>
                      )}
                    </div>
                    {isReconnecting && (
                      <div className="mt-1">
                        <Progress value={60} className="h-1" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* System Services */}
              {showSystemHealth && (
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">System Services</h4>
                  <div className="space-y-2">
                    {systemStatus.map((service) => (
                      <div key={service.service} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                        <div className="flex items-center gap-2">
                          {getServiceIcon(service.service)}
                          {getStatusIcon(service.status)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{service.service}</span>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {formatUptime(service.uptime)}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {formatResponseTime(service.responseTime)}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Last check: {formatTimeAgo(service.lastCheck)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Performance Metrics */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Performance</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2 mb-1">
                      <Server className="w-4 h-4" />
                      <span className="text-sm font-medium">Cache</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Hit Rate: {cacheStats.hitRate.toFixed(1)}%</p>
                      <p>Size: {cacheStats.size} items</p>
                    </div>
                  </div>
                  
                  <div className="p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-4 h-4" />
                      <span className="text-sm font-medium">Notifications</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Total: {notificationStats.total}</p>
                      <p>Unread: {notificationStats.unread}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-2 pt-2 border-t">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => wsManager.reconnect()}
                  disabled={connectionState === 'connected'}
                >
                  Reconnect
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => cacheManager?.clear()}
                >
                  Clear Cache
                </Button>
              </div>
            </CardContent>
          </Card>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default StatusIndicator