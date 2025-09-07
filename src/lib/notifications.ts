"use client"

import { EventEmitter } from 'events'
import { wsManager } from './websocket'

export interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error' | 'gift' | 'social' | 'gamification'
  title: string
  message: string
  timestamp: number
  read: boolean
  persistent?: boolean
  actions?: NotificationAction[]
  metadata?: Record<string, any>
  expiresAt?: number
  priority?: 'low' | 'medium' | 'high' | 'urgent'
  category?: string
  userId?: string
  relatedId?: string
}

export interface NotificationAction {
  id: string
  label: string
  type: 'primary' | 'secondary' | 'danger'
  handler: () => void | Promise<void>
}

export interface NotificationConfig {
  maxNotifications?: number
  defaultExpiration?: number
  enablePersistence?: boolean
  enableSound?: boolean
  enableDesktop?: boolean
  soundUrl?: string
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'
  autoClose?: boolean
  autoCloseDelay?: number
}

export interface NotificationStats {
  total: number
  unread: number
  byType: Record<string, number>
  byCategory: Record<string, number>
  recentCount: number
}

class NotificationManager extends EventEmitter {
  private notifications: Map<string, Notification> = new Map()
  private config: Required<NotificationConfig>
  private cleanupTimer: NodeJS.Timeout | null = null
  private soundEnabled: boolean = true
  private desktopPermission: NotificationPermission = 'default'

  constructor(config: NotificationConfig = {}) {
    super()
    this.config = {
      maxNotifications: 100,
      defaultExpiration: 24 * 60 * 60 * 1000, // 24 hours
      enablePersistence: true,
      enableSound: true,
      enableDesktop: true,
      soundUrl: '/sounds/notification.mp3',
      position: 'top-right',
      autoClose: true,
      autoCloseDelay: 5000,
      ...config
    }

    this.init()
  }

  private async init(): Promise<void> {
    // Request desktop notification permission
    if (this.config.enableDesktop && typeof window !== 'undefined' && 'Notification' in window) {
      this.desktopPermission = await Notification.requestPermission()
    }

    // Load persisted notifications
    this.loadFromStorage()

    // Start cleanup timer
    this.startCleanup()

    // Listen to WebSocket events for real-time notifications
    this.setupWebSocketListeners()
  }

  private setupWebSocketListeners(): void {
    wsManager.subscribe('notification', (data: any) => {
      this.handleRealtimeNotification(data)
    })

    wsManager.subscribe('gift_received', (data: any) => {
      this.addNotification({
        type: 'gift',
        title: 'Gift Received!',
        message: `You received a ${data.giftName} from ${data.senderName}`,
        priority: 'high',
        category: 'gifts',
        relatedId: data.giftId,
        actions: [
          {
            id: 'view',
            label: 'View Gift',
            type: 'primary',
            handler: () => window.location.href = `/gifts/${data.giftId}`
          },
          {
            id: 'thank',
            label: 'Send Thanks',
            type: 'secondary',
            handler: () => this.sendThankYou(data.senderId)
          }
        ]
      })
    })

    wsManager.subscribe('social_activity', (data: any) => {
      this.addNotification({
        type: 'social',
        title: 'Social Activity',
        message: data.message,
        category: 'social',
        relatedId: data.activityId,
        priority: 'medium'
      })
    })

    wsManager.subscribe('gamification_achievement', (data: any) => {
      this.addNotification({
        type: 'gamification',
        title: 'Achievement Unlocked!',
        message: `You earned: ${data.achievementName}`,
        priority: 'high',
        category: 'achievements',
        persistent: true,
        actions: [
          {
            id: 'view',
            label: 'View Achievement',
            type: 'primary',
            handler: () => window.location.href = '/gamification'
          }
        ]
      })
    })
  }

  private handleRealtimeNotification(data: any): void {
    const notification: Partial<Notification> = {
      type: data.type || 'info',
      title: data.title,
      message: data.message,
      priority: data.priority || 'medium',
      category: data.category,
      relatedId: data.relatedId,
      metadata: data.metadata
    }

    this.addNotification(notification)
  }

  addNotification(notification: Partial<Notification>): string {
    const id = notification.id || this.generateId()
    const now = Date.now()
    
    const fullNotification: Notification = {
      id,
      type: 'info',
      title: '',
      message: '',
      timestamp: now,
      read: false,
      priority: 'medium',
      expiresAt: now + this.config.defaultExpiration,
      ...notification
    }

    // Check if we need to remove old notifications
    if (this.notifications.size >= this.config.maxNotifications) {
      this.removeOldestNotification()
    }

    this.notifications.set(id, fullNotification)
    this.emit('added', fullNotification)

    // Play sound if enabled
    if (this.config.enableSound && this.soundEnabled) {
      this.playNotificationSound()
    }

    // Show desktop notification if enabled
    if (this.config.enableDesktop && this.desktopPermission === 'granted') {
      this.showDesktopNotification(fullNotification)
    }

    // Save to storage
    this.saveToStorage()

    return id
  }

  getNotification(id: string): Notification | null {
    return this.notifications.get(id) || null
  }

  getAllNotifications(): Notification[] {
    return Array.from(this.notifications.values())
      .sort((a, b) => b.timestamp - a.timestamp)
  }

  getUnreadNotifications(): Notification[] {
    return this.getAllNotifications().filter(n => !n.read)
  }

  getNotificationsByType(type: Notification['type']): Notification[] {
    return this.getAllNotifications().filter(n => n.type === type)
  }

  getNotificationsByCategory(category: string): Notification[] {
    return this.getAllNotifications().filter(n => n.category === category)
  }

  markAsRead(id: string): boolean {
    const notification = this.notifications.get(id)
    if (!notification || notification.read) {
      return false
    }

    notification.read = true
    this.notifications.set(id, notification)
    this.emit('read', notification)
    this.saveToStorage()
    return true
  }

  markAllAsRead(): number {
    let marked = 0
    for (const [id, notification] of this.notifications.entries()) {
      if (!notification.read) {
        notification.read = true
        this.notifications.set(id, notification)
        marked++
      }
    }

    if (marked > 0) {
      this.emit('allRead', marked)
      this.saveToStorage()
    }

    return marked
  }

  removeNotification(id: string): boolean {
    const notification = this.notifications.get(id)
    if (!notification) {
      return false
    }

    this.notifications.delete(id)
    this.emit('removed', notification)
    this.saveToStorage()
    return true
  }

  clearAll(): number {
    const count = this.notifications.size
    this.notifications.clear()
    this.emit('cleared', count)
    this.saveToStorage()
    return count
  }

  clearByType(type: Notification['type']): number {
    let cleared = 0
    const toRemove: string[] = []

    for (const [id, notification] of this.notifications.entries()) {
      if (notification.type === type) {
        toRemove.push(id)
      }
    }

    toRemove.forEach(id => {
      if (this.removeNotification(id)) {
        cleared++
      }
    })

    return cleared
  }

  clearByCategory(category: string): number {
    let cleared = 0
    const toRemove: string[] = []

    for (const [id, notification] of this.notifications.entries()) {
      if (notification.category === category) {
        toRemove.push(id)
      }
    }

    toRemove.forEach(id => {
      if (this.removeNotification(id)) {
        cleared++
      }
    })

    return cleared
  }

  getStats(): NotificationStats {
    const notifications = this.getAllNotifications()
    const unread = notifications.filter(n => !n.read)
    const recent = notifications.filter(n => Date.now() - n.timestamp < 24 * 60 * 60 * 1000)

    const byType: Record<string, number> = {}
    const byCategory: Record<string, number> = {}

    notifications.forEach(n => {
      byType[n.type] = (byType[n.type] || 0) + 1
      if (n.category) {
        byCategory[n.category] = (byCategory[n.category] || 0) + 1
      }
    })

    return {
      total: notifications.length,
      unread: unread.length,
      byType,
      byCategory,
      recentCount: recent.length
    }
  }

  // Configuration methods
  setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled
    this.emit('configChanged', { soundEnabled: enabled })
  }

  isSoundEnabled(): boolean {
    return this.soundEnabled
  }

  updateConfig(config: Partial<NotificationConfig>): void {
    Object.assign(this.config, config)
    this.emit('configChanged', config)
  }

  getConfig(): NotificationConfig {
    return { ...this.config }
  }

  // Utility methods
  private generateId(): string {
    return `notification_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private removeOldestNotification(): void {
    const notifications = this.getAllNotifications()
    if (notifications.length === 0) return

    // Remove the oldest non-persistent notification
    const oldestNonPersistent = notifications
      .filter(n => !n.persistent)
      .sort((a, b) => a.timestamp - b.timestamp)[0]

    if (oldestNonPersistent) {
      this.removeNotification(oldestNonPersistent.id)
    } else {
      // If all are persistent, remove the oldest one anyway
      const oldest = notifications.sort((a, b) => a.timestamp - b.timestamp)[0]
      this.removeNotification(oldest.id)
    }
  }

  private cleanup(): number {
    let cleaned = 0
    const now = Date.now()
    const toRemove: string[] = []

    for (const [id, notification] of this.notifications.entries()) {
      if (notification.expiresAt && now > notification.expiresAt) {
        toRemove.push(id)
      }
    }

    toRemove.forEach(id => {
      if (this.removeNotification(id)) {
        cleaned++
      }
    })

    if (cleaned > 0) {
      this.emit('cleanup', { itemsCleaned: cleaned })
    }

    return cleaned
  }

  private startCleanup(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer)
    }

    this.cleanupTimer = setInterval(() => {
      this.cleanup()
    }, 60 * 1000) // Clean up every minute
  }

  private playNotificationSound(): void {
    if (typeof window === 'undefined') return

    try {
      const audio = new Audio(this.config.soundUrl)
      audio.volume = 0.5
      audio.play().catch(() => {
        // Ignore audio play errors (user interaction required)
      })
    } catch (error) {
      console.warn('Failed to play notification sound:', error)
    }
  }

  private showDesktopNotification(notification: Notification): void {
    if (typeof window === 'undefined' || !('Notification' in window)) return

    try {
      const desktopNotification = new Notification(notification.title, {
        body: notification.message,
        icon: '/icons/notification-icon.png',
        tag: notification.id,
        requireInteraction: notification.priority === 'urgent'
      })

      desktopNotification.onclick = () => {
        window.focus()
        this.emit('desktopClick', notification)
        desktopNotification.close()
      }

      // Auto close after delay
      if (this.config.autoClose && notification.priority !== 'urgent') {
        setTimeout(() => {
          desktopNotification.close()
        }, this.config.autoCloseDelay)
      }
    } catch (error) {
      console.warn('Failed to show desktop notification:', error)
    }
  }

  private saveToStorage(): void {
    if (!this.config.enablePersistence || typeof window === 'undefined') {
      return
    }

    try {
      const data = {
        notifications: Array.from(this.notifications.entries()),
        config: this.config,
        timestamp: Date.now()
      }
      localStorage.setItem('gifli_notifications', JSON.stringify(data))
    } catch (error) {
      console.warn('Failed to save notifications to storage:', error)
    }
  }

  private loadFromStorage(): void {
    if (!this.config.enablePersistence || typeof window === 'undefined') {
      return
    }

    try {
      const stored = localStorage.getItem('gifli_notifications')
      if (!stored) return

      const data = JSON.parse(stored)
      if (!data.notifications || !Array.isArray(data.notifications)) return

      // Restore notifications (check expiration)
      const now = Date.now()
      let loaded = 0

      data.notifications.forEach(([id, notification]: [string, Notification]) => {
        if (!notification.expiresAt || now < notification.expiresAt) {
          this.notifications.set(id, notification)
          loaded++
        }
      })

      console.log(`Loaded ${loaded} notifications from storage`)
    } catch (error) {
      console.warn('Failed to load notifications from storage:', error)
    }
  }

  private async sendThankYou(userId: string): Promise<void> {
    try {
      // This would typically make an API call
      console.log(`Sending thank you to user ${userId}`)
      
      this.addNotification({
        type: 'success',
        title: 'Thank You Sent!',
        message: 'Your thank you message has been delivered.',
        priority: 'low'
      })
    } catch (error) {
      this.addNotification({
        type: 'error',
        title: 'Failed to Send',
        message: 'Could not send thank you message. Please try again.',
        priority: 'medium'
      })
    }
  }

  destroy(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer)
      this.cleanupTimer = null
    }
    this.notifications.clear()
    this.removeAllListeners()
  }
}

// Singleton instance
let notificationManager: NotificationManager | null = null

export function createNotificationManager(config?: NotificationConfig): NotificationManager {
  if (notificationManager) {
    notificationManager.destroy()
  }
  
  notificationManager = new NotificationManager(config)
  return notificationManager
}

export function getNotificationManager(): NotificationManager | null {
  return notificationManager
}

// React hook for notifications
export function useNotifications() {
  const [notifications, setNotifications] = React.useState<Notification[]>([])
  const [stats, setStats] = React.useState<NotificationStats>({
    total: 0,
    unread: 0,
    byType: {},
    byCategory: {},
    recentCount: 0
  })

  React.useEffect(() => {
    if (!notificationManager) return

    const updateNotifications = () => {
      setNotifications(notificationManager!.getAllNotifications())
      setStats(notificationManager!.getStats())
    }

    const handleNotificationEvent = () => updateNotifications()

    notificationManager.on('added', handleNotificationEvent)
    notificationManager.on('read', handleNotificationEvent)
    notificationManager.on('removed', handleNotificationEvent)
    notificationManager.on('cleared', handleNotificationEvent)
    notificationManager.on('allRead', handleNotificationEvent)

    // Initial load
    updateNotifications()

    return () => {
      notificationManager?.off('added', handleNotificationEvent)
      notificationManager?.off('read', handleNotificationEvent)
      notificationManager?.off('removed', handleNotificationEvent)
      notificationManager?.off('cleared', handleNotificationEvent)
      notificationManager?.off('allRead', handleNotificationEvent)
    }
  }, [])

  const addNotification = React.useCallback((notification: Partial<Notification>): string => {
    return notificationManager?.addNotification(notification) || ''
  }, [])

  const markAsRead = React.useCallback((id: string): boolean => {
    return notificationManager?.markAsRead(id) || false
  }, [])

  const markAllAsRead = React.useCallback((): number => {
    return notificationManager?.markAllAsRead() || 0
  }, [])

  const removeNotification = React.useCallback((id: string): boolean => {
    return notificationManager?.removeNotification(id) || false
  }, [])

  const clearAll = React.useCallback((): number => {
    return notificationManager?.clearAll() || 0
  }, [])

  return {
    notifications,
    stats,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
    manager: notificationManager
  }
}

// Import React for the hook
import React from 'react'

export { NotificationManager }