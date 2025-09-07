"use client"

import { EventEmitter } from 'events'

interface WebSocketMessage {
  type: string
  payload: any
  timestamp: number
  id?: string
}

interface WebSocketConfig {
  url: string
  reconnectInterval?: number
  maxReconnectAttempts?: number
  heartbeatInterval?: number
  debug?: boolean
}

interface ConnectionState {
  isConnected: boolean
  isConnecting: boolean
  reconnectAttempts: number
  lastConnected?: Date
  lastError?: string
}

class WebSocketManager extends EventEmitter {
  private ws: WebSocket | null = null
  private config: Required<WebSocketConfig>
  private state: ConnectionState
  private reconnectTimer: NodeJS.Timeout | null = null
  private heartbeatTimer: NodeJS.Timeout | null = null
  private messageQueue: WebSocketMessage[] = []
  private subscriptions: Map<string, Set<(data: any) => void>> = new Map()

  constructor(config: WebSocketConfig) {
    super()
    this.config = {
      reconnectInterval: 5000,
      maxReconnectAttempts: 10,
      heartbeatInterval: 30000,
      debug: false,
      ...config
    }
    this.state = {
      isConnected: false,
      isConnecting: false,
      reconnectAttempts: 0
    }
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.state.isConnected || this.state.isConnecting) {
        resolve()
        return
      }

      this.state.isConnecting = true
      this.log('Connecting to WebSocket...', this.config.url)

      try {
        this.ws = new WebSocket(this.config.url)
        
        this.ws.onopen = () => {
          this.log('WebSocket connected')
          this.state.isConnected = true
          this.state.isConnecting = false
          this.state.reconnectAttempts = 0
          this.state.lastConnected = new Date()
          this.state.lastError = undefined
          
          this.startHeartbeat()
          this.flushMessageQueue()
          this.emit('connected')
          resolve()
        }

        this.ws.onmessage = (event) => {
          try {
            const message: WebSocketMessage = JSON.parse(event.data)
            this.handleMessage(message)
          } catch (error) {
            this.log('Error parsing message:', error)
          }
        }

        this.ws.onclose = (event) => {
          this.log('WebSocket closed:', event.code, event.reason)
          this.cleanup()
          
          if (!event.wasClean && this.state.reconnectAttempts < this.config.maxReconnectAttempts) {
            this.scheduleReconnect()
          } else {
            this.emit('disconnected', event)
          }
        }

        this.ws.onerror = (error) => {
          this.log('WebSocket error:', error)
          this.state.lastError = 'Connection error'
          this.emit('error', error)
          
          if (this.state.isConnecting) {
            reject(error)
          }
        }
      } catch (error) {
        this.state.isConnecting = false
        this.state.lastError = 'Failed to create WebSocket'
        reject(error)
      }
    })
  }

  disconnect(): void {
    this.log('Disconnecting WebSocket...')
    this.clearTimers()
    
    if (this.ws) {
      this.ws.close(1000, 'Client disconnect')
      this.ws = null
    }
    
    this.cleanup()
  }

  send(type: string, payload: any): void {
    const message: WebSocketMessage = {
      type,
      payload,
      timestamp: Date.now(),
      id: this.generateId()
    }

    if (this.state.isConnected && this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message))
      this.log('Message sent:', message)
    } else {
      this.log('Queueing message (not connected):', message)
      this.messageQueue.push(message)
    }
  }

  subscribe(eventType: string, callback: (data: any) => void): () => void {
    if (!this.subscriptions.has(eventType)) {
      this.subscriptions.set(eventType, new Set())
    }
    
    this.subscriptions.get(eventType)!.add(callback)
    this.log(`Subscribed to ${eventType}`)

    // Return unsubscribe function
    return () => {
      const callbacks = this.subscriptions.get(eventType)
      if (callbacks) {
        callbacks.delete(callback)
        if (callbacks.size === 0) {
          this.subscriptions.delete(eventType)
        }
      }
      this.log(`Unsubscribed from ${eventType}`)
    }
  }

  getState(): ConnectionState {
    return { ...this.state }
  }

  private handleMessage(message: WebSocketMessage): void {
    this.log('Message received:', message)
    
    // Handle system messages
    switch (message.type) {
      case 'ping':
        this.send('pong', { timestamp: Date.now() })
        break
      case 'pong':
        // Heartbeat response received
        break
      default:
        // Emit to subscribers
        const callbacks = this.subscriptions.get(message.type)
        if (callbacks) {
          callbacks.forEach(callback => {
            try {
              callback(message.payload)
            } catch (error) {
              this.log('Error in message callback:', error)
            }
          })
        }
        
        // Emit generic message event
        this.emit('message', message)
        break
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
    }

    this.state.reconnectAttempts++
    const delay = Math.min(
      this.config.reconnectInterval * Math.pow(2, this.state.reconnectAttempts - 1),
      30000 // Max 30 seconds
    )

    this.log(`Scheduling reconnect attempt ${this.state.reconnectAttempts} in ${delay}ms`)
    
    this.reconnectTimer = setTimeout(() => {
      this.connect().catch(error => {
        this.log('Reconnect failed:', error)
      })
    }, delay)
  }

  private startHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer)
    }

    this.heartbeatTimer = setInterval(() => {
      if (this.state.isConnected) {
        this.send('ping', { timestamp: Date.now() })
      }
    }, this.config.heartbeatInterval)
  }

  private flushMessageQueue(): void {
    while (this.messageQueue.length > 0) {
      const message = this.messageQueue.shift()!
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(message))
        this.log('Queued message sent:', message)
      } else {
        // Put it back if connection is lost
        this.messageQueue.unshift(message)
        break
      }
    }
  }

  private cleanup(): void {
    this.state.isConnected = false
    this.state.isConnecting = false
    this.clearTimers()
  }

  private clearTimers(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
    
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer)
      this.heartbeatTimer = null
    }
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  private log(...args: any[]): void {
    if (this.config.debug) {
      console.log('[WebSocket]', ...args)
    }
  }
}

// Real-time event types
export const REALTIME_EVENTS = {
  // User events
  USER_ONLINE: 'user:online',
  USER_OFFLINE: 'user:offline',
  USER_TYPING: 'user:typing',
  
  // Gift events
  GIFT_SENT: 'gift:sent',
  GIFT_RECEIVED: 'gift:received',
  GIFT_OPENED: 'gift:opened',
  GIFT_LIKED: 'gift:liked',
  
  // Social events
  FRIEND_REQUEST: 'social:friend_request',
  FRIEND_ACCEPTED: 'social:friend_accepted',
  GROUP_INVITE: 'social:group_invite',
  GROUP_MESSAGE: 'social:group_message',
  
  // Notification events
  NOTIFICATION: 'notification:new',
  NOTIFICATION_READ: 'notification:read',
  
  // System events
  SYSTEM_MAINTENANCE: 'system:maintenance',
  SYSTEM_UPDATE: 'system:update',
  
  // Gamification events
  ACHIEVEMENT_UNLOCKED: 'gamification:achievement',
  LEVEL_UP: 'gamification:level_up',
  STREAK_UPDATED: 'gamification:streak',
  COINS_EARNED: 'gamification:coins',
  
  // Admin events
  ADMIN_ALERT: 'admin:alert',
  ADMIN_BROADCAST: 'admin:broadcast'
} as const

// Singleton instance
let wsManager: WebSocketManager | null = null

export function createWebSocketManager(config: WebSocketConfig): WebSocketManager {
  if (wsManager) {
    wsManager.disconnect()
  }
  
  wsManager = new WebSocketManager(config)
  return wsManager
}

export function getWebSocketManager(): WebSocketManager | null {
  return wsManager
}

// React hook for WebSocket
export function useWebSocket() {
  const [isConnected, setIsConnected] = React.useState(false)
  const [connectionState, setConnectionState] = React.useState<ConnectionState>({
    isConnected: false,
    isConnecting: false,
    reconnectAttempts: 0
  })

  React.useEffect(() => {
    if (!wsManager) {
      return
    }

    const updateState = () => {
      const state = wsManager!.getState()
      setIsConnected(state.isConnected)
      setConnectionState(state)
    }

    const handleConnected = () => updateState()
    const handleDisconnected = () => updateState()
    const handleError = () => updateState()

    wsManager.on('connected', handleConnected)
    wsManager.on('disconnected', handleDisconnected)
    wsManager.on('error', handleError)

    // Initial state
    updateState()

    return () => {
      wsManager?.off('connected', handleConnected)
      wsManager?.off('disconnected', handleDisconnected)
      wsManager?.off('error', handleError)
    }
  }, [])

  const send = React.useCallback((type: string, payload: any) => {
    wsManager?.send(type, payload)
  }, [])

  const subscribe = React.useCallback((eventType: string, callback: (data: any) => void) => {
    return wsManager?.subscribe(eventType, callback) || (() => {})
  }, [])

  return {
    isConnected,
    connectionState,
    send,
    subscribe,
    manager: wsManager
  }
}

// Import React for the hook
import React from 'react'

export { WebSocketManager }
export type { WebSocketMessage, WebSocketConfig, ConnectionState }