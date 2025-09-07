"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  BellOff, 
  X, 
  Check, 
  CheckCheck, 
  Trash2, 
  Settings, 
  Filter,
  Gift,
  Users,
  Trophy,
  AlertCircle,
  Info,
  CheckCircle,
  XCircle,
  Volume2,
  VolumeX
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useNotifications, Notification } from '@/lib/notifications'

interface NotificationCenterProps {
  className?: string
  showBadge?: boolean
  maxDisplayed?: number
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({
  className = '',
  showBadge = true,
  maxDisplayed = 5,
  position = 'top-right'
}) => {
  const {
    notifications,
    stats,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
    manager
  } = useNotifications()

  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [showToasts, setShowToasts] = useState(true)
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([])

  // Filter notifications based on active tab
  useEffect(() => {
    let filtered = notifications
    
    if (activeTab !== 'all') {
      filtered = notifications.filter(notification => {
        switch (activeTab) {
          case 'unread':
            return !notification.read
          case 'gifts':
            return notification.type === 'gift'
          case 'social':
            return notification.type === 'social'
          case 'achievements':
            return notification.type === 'gamification'
          case 'system':
            return notification.type === 'info' || notification.type === 'warning' || notification.type === 'error'
          default:
            return true
        }
      })
    }
    
    setFilteredNotifications(filtered.slice(0, 50)) // Limit to 50 notifications
  }, [notifications, activeTab])

  // Handle sound settings
  useEffect(() => {
    if (manager) {
      manager.setSoundEnabled(soundEnabled)
    }
  }, [soundEnabled, manager])

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'gift':
        return <Gift className="w-4 h-4" />
      case 'social':
        return <Users className="w-4 h-4" />
      case 'gamification':
        return <Trophy className="w-4 h-4" />
      case 'success':
        return <CheckCircle className="w-4 h-4" />
      case 'warning':
        return <AlertCircle className="w-4 h-4" />
      case 'error':
        return <XCircle className="w-4 h-4" />
      case 'info':
      default:
        return <Info className="w-4 h-4" />
    }
  }

  const getNotificationColor = (type: Notification['type']) => {
    switch (type) {
      case 'gift':
        return 'text-green-600 bg-green-50'
      case 'social':
        return 'text-blue-600 bg-blue-50'
      case 'gamification':
        return 'text-yellow-600 bg-yellow-50'
      case 'success':
        return 'text-green-600 bg-green-50'
      case 'warning':
        return 'text-orange-600 bg-orange-50'
      case 'error':
        return 'text-red-600 bg-red-50'
      case 'info':
      default:
        return 'text-blue-600 bg-blue-50'
    }
  }

  const getPriorityColor = (priority: Notification['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500'
      case 'high':
        return 'bg-orange-500'
      case 'medium':
        return 'bg-blue-500'
      case 'low':
      default:
        return 'bg-gray-500'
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

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      markAsRead(notification.id)
    }
    
    // Handle notification actions
    if (notification.actions && notification.actions.length > 0) {
      // For now, just execute the first action
      notification.actions[0].handler()
    }
  }

  const handleMarkAllRead = () => {
    markAllAsRead()
  }

  const handleClearAll = () => {
    clearAll()
  }

  // Toast notifications for new notifications
  const [toastNotifications, setToastNotifications] = useState<Notification[]>([])

  useEffect(() => {
    if (!showToasts) return

    const recentNotifications = notifications.filter(
      n => Date.now() - n.timestamp < 5000 && !n.read
    ).slice(0, maxDisplayed)

    setToastNotifications(recentNotifications)

    // Auto-remove toasts after 5 seconds
    const timer = setTimeout(() => {
      setToastNotifications([])
    }, 5000)

    return () => clearTimeout(timer)
  }, [notifications, showToasts, maxDisplayed])

  return (
    <>
      {/* Notification Bell */}
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className={`relative ${className}`}>
            {stats.unread > 0 ? (
              <Bell className="w-5 h-5" />
            ) : (
              <BellOff className="w-5 h-5" />
            )}
            {showBadge && stats.unread > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
              >
                {stats.unread > 99 ? '99+' : stats.unread}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        
        <PopoverContent className="w-96 p-0" align="end">
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Notifications</CardTitle>
                <div className="flex items-center gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Settings</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                          <span>Sound</span>
                        </div>
                        <Switch
                          checked={soundEnabled}
                          onCheckedChange={setSoundEnabled}
                        />
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4" />
                          <span>Toast Notifications</span>
                        </div>
                        <Switch
                          checked={showToasts}
                          onCheckedChange={setShowToasts}
                        />
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleMarkAllRead}
                    disabled={stats.unread === 0}
                    className="p-2"
                  >
                    <CheckCheck className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearAll}
                    disabled={stats.total === 0}
                    className="p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{stats.total} total</span>
                <span>{stats.unread} unread</span>
                <span>{stats.recentCount} recent</span>
              </div>
            </CardHeader>
            
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="px-4 pb-3">
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="unread">Unread</TabsTrigger>
                    <TabsTrigger value="gifts">Gifts</TabsTrigger>
                    <TabsTrigger value="social">Social</TabsTrigger>
                    <TabsTrigger value="achievements">Awards</TabsTrigger>
                    <TabsTrigger value="system">System</TabsTrigger>
                  </TabsList>
                </div>
                
                <div className="max-h-96 overflow-y-auto">
                  {filteredNotifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                      <Bell className="w-8 h-8 mb-2" />
                      <p>No notifications</p>
                    </div>
                  ) : (
                    <AnimatePresence>
                      {filteredNotifications.map((notification, index) => (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.2, delay: index * 0.02 }}
                          className="border-b border-border last:border-b-0"
                        >
                          <div 
                            className={`flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors cursor-pointer ${
                              !notification.read ? 'bg-muted/30' : ''
                            }`}
                            onClick={() => handleNotificationClick(notification)}
                          >
                            <div className={`p-2 rounded-full ${getNotificationColor(notification.type)}`}>
                              {getNotificationIcon(notification.type)}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`font-medium text-sm ${
                                  !notification.read ? 'text-foreground' : 'text-muted-foreground'
                                }`}>
                                  {notification.title}
                                </span>
                                {!notification.read && (
                                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                )}
                                {notification.priority && notification.priority !== 'medium' && (
                                  <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification.priority)}`} />
                                )}
                              </div>
                              
                              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                {notification.message}
                              </p>
                              
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">
                                  {formatTimeAgo(notification.timestamp)}
                                </span>
                                
                                <div className="flex items-center gap-1">
                                  {!notification.read && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        markAsRead(notification.id)
                                      }}
                                      className="h-6 px-2"
                                    >
                                      <Check className="w-3 h-3" />
                                    </Button>
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      removeNotification(notification.id)
                                    }}
                                    className="h-6 px-2"
                                  >
                                    <X className="w-3 h-3" />
                                  </Button>
                                </div>
                              </div>
                              
                              {notification.actions && notification.actions.length > 0 && (
                                <div className="flex items-center gap-2 mt-2">
                                  {notification.actions.map((action) => (
                                    <Button
                                      key={action.id}
                                      variant={action.type === 'primary' ? 'default' : 'outline'}
                                      size="sm"
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        action.handler()
                                      }}
                                      className="h-7 px-3 text-xs"
                                    >
                                      {action.label}
                                    </Button>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </PopoverContent>
      </Popover>
      
      {/* Toast Notifications */}
      {showToasts && (
        <div className={`fixed z-50 flex flex-col gap-2 ${
          position === 'top-right' ? 'top-4 right-4' :
          position === 'top-left' ? 'top-4 left-4' :
          position === 'bottom-right' ? 'bottom-4 right-4' :
          position === 'bottom-left' ? 'bottom-4 left-4' :
          position === 'top-center' ? 'top-4 left-1/2 transform -translate-x-1/2' :
          'bottom-4 left-1/2 transform -translate-x-1/2'
        }`}>
          <AnimatePresence>
            {toastNotifications.map((notification) => (
              <motion.div
                key={`toast-${notification.id}`}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-background border border-border rounded-lg shadow-lg p-4 max-w-sm"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-1 rounded-full ${getNotificationColor(notification.type)}`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{notification.title}</span>
                      {notification.priority && notification.priority !== 'medium' && (
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification.priority)}`} />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {notification.message}
                    </p>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setToastNotifications(prev => 
                        prev.filter(n => n.id !== notification.id)
                      )
                    }}
                    className="p-1 h-6 w-6"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </>
  )
}

export default NotificationCenter