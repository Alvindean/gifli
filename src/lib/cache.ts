"use client"

import { EventEmitter } from 'events'

interface CacheItem<T = any> {
  key: string
  value: T
  timestamp: number
  ttl?: number
  tags?: string[]
  metadata?: Record<string, any>
}

interface CacheConfig {
  maxSize?: number
  defaultTTL?: number
  cleanupInterval?: number
  enablePersistence?: boolean
  storageKey?: string
  debug?: boolean
}

interface CacheStats {
  hits: number
  misses: number
  sets: number
  deletes: number
  evictions: number
  size: number
  hitRate: number
}

class CacheManager extends EventEmitter {
  private cache: Map<string, CacheItem> = new Map()
  private config: Required<CacheConfig>
  private stats: CacheStats
  private cleanupTimer: NodeJS.Timeout | null = null
  private accessOrder: string[] = []

  constructor(config: CacheConfig = {}) {
    super()
    this.config = {
      maxSize: 1000,
      defaultTTL: 5 * 60 * 1000, // 5 minutes
      cleanupInterval: 60 * 1000, // 1 minute
      enablePersistence: false,
      storageKey: 'gifli_cache',
      debug: false,
      ...config
    }
    
    this.stats = {
      hits: 0,
      misses: 0,
      sets: 0,
      deletes: 0,
      evictions: 0,
      size: 0,
      hitRate: 0
    }

    this.startCleanup()
    this.loadFromStorage()
  }

  set<T>(key: string, value: T, options?: {
    ttl?: number
    tags?: string[]
    metadata?: Record<string, any>
  }): void {
    const item: CacheItem<T> = {
      key,
      value,
      timestamp: Date.now(),
      ttl: options?.ttl || this.config.defaultTTL,
      tags: options?.tags,
      metadata: options?.metadata
    }

    // Check if we need to evict items
    if (this.cache.size >= this.config.maxSize && !this.cache.has(key)) {
      this.evictLRU()
    }

    this.cache.set(key, item)
    this.updateAccessOrder(key)
    this.stats.sets++
    this.stats.size = this.cache.size
    this.updateHitRate()

    this.log(`Set cache item: ${key}`)
    this.emit('set', { key, value, item })
    this.saveToStorage()
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key)
    
    if (!item) {
      this.stats.misses++
      this.updateHitRate()
      this.log(`Cache miss: ${key}`)
      return null
    }

    // Check if item has expired
    if (this.isExpired(item)) {
      this.delete(key)
      this.stats.misses++
      this.updateHitRate()
      this.log(`Cache expired: ${key}`)
      return null
    }

    this.updateAccessOrder(key)
    this.stats.hits++
    this.updateHitRate()
    this.log(`Cache hit: ${key}`)
    
    return item.value as T
  }

  has(key: string): boolean {
    const item = this.cache.get(key)
    if (!item) return false
    
    if (this.isExpired(item)) {
      this.delete(key)
      return false
    }
    
    return true
  }

  delete(key: string): boolean {
    const deleted = this.cache.delete(key)
    if (deleted) {
      this.removeFromAccessOrder(key)
      this.stats.deletes++
      this.stats.size = this.cache.size
      this.log(`Deleted cache item: ${key}`)
      this.emit('delete', { key })
      this.saveToStorage()
    }
    return deleted
  }

  clear(): void {
    const size = this.cache.size
    this.cache.clear()
    this.accessOrder = []
    this.stats.size = 0
    this.log(`Cleared cache (${size} items)`)
    this.emit('clear', { itemsCleared: size })
    this.saveToStorage()
  }

  invalidateByTag(tag: string): number {
    let invalidated = 0
    const keysToDelete: string[] = []

    for (const [key, item] of this.cache.entries()) {
      if (item.tags?.includes(tag)) {
        keysToDelete.push(key)
      }
    }

    keysToDelete.forEach(key => {
      if (this.delete(key)) {
        invalidated++
      }
    })

    this.log(`Invalidated ${invalidated} items with tag: ${tag}`)
    this.emit('invalidateByTag', { tag, itemsInvalidated: invalidated })
    return invalidated
  }

  invalidateByPattern(pattern: RegExp): number {
    let invalidated = 0
    const keysToDelete: string[] = []

    for (const key of this.cache.keys()) {
      if (pattern.test(key)) {
        keysToDelete.push(key)
      }
    }

    keysToDelete.forEach(key => {
      if (this.delete(key)) {
        invalidated++
      }
    })

    this.log(`Invalidated ${invalidated} items matching pattern: ${pattern}`)
    this.emit('invalidateByPattern', { pattern, itemsInvalidated: invalidated })
    return invalidated
  }

  getStats(): CacheStats {
    return { ...this.stats }
  }

  getKeys(): string[] {
    return Array.from(this.cache.keys())
  }

  getSize(): number {
    return this.cache.size
  }

  getItem(key: string): CacheItem | null {
    return this.cache.get(key) || null
  }

  // Batch operations
  mget<T>(keys: string[]): Record<string, T | null> {
    const result: Record<string, T | null> = {}
    keys.forEach(key => {
      result[key] = this.get<T>(key)
    })
    return result
  }

  mset<T>(items: Record<string, T>, options?: {
    ttl?: number
    tags?: string[]
    metadata?: Record<string, any>
  }): void {
    Object.entries(items).forEach(([key, value]) => {
      this.set(key, value, options)
    })
  }

  mdelete(keys: string[]): number {
    let deleted = 0
    keys.forEach(key => {
      if (this.delete(key)) {
        deleted++
      }
    })
    return deleted
  }

  // Utility methods
  cleanup(): number {
    let cleaned = 0
    const now = Date.now()
    const keysToDelete: string[] = []

    for (const [key, item] of this.cache.entries()) {
      if (this.isExpired(item, now)) {
        keysToDelete.push(key)
      }
    }

    keysToDelete.forEach(key => {
      if (this.delete(key)) {
        cleaned++
      }
    })

    if (cleaned > 0) {
      this.log(`Cleaned up ${cleaned} expired items`)
      this.emit('cleanup', { itemsCleaned: cleaned })
    }

    return cleaned
  }

  private isExpired(item: CacheItem, now: number = Date.now()): boolean {
    if (!item.ttl) return false
    return (now - item.timestamp) > item.ttl
  }

  private evictLRU(): void {
    if (this.accessOrder.length === 0) return
    
    const lruKey = this.accessOrder[0]
    if (this.delete(lruKey)) {
      this.stats.evictions++
      this.log(`Evicted LRU item: ${lruKey}`)
      this.emit('evict', { key: lruKey, reason: 'lru' })
    }
  }

  private updateAccessOrder(key: string): void {
    // Remove from current position
    this.removeFromAccessOrder(key)
    // Add to end (most recently used)
    this.accessOrder.push(key)
  }

  private removeFromAccessOrder(key: string): void {
    const index = this.accessOrder.indexOf(key)
    if (index > -1) {
      this.accessOrder.splice(index, 1)
    }
  }

  private updateHitRate(): void {
    const total = this.stats.hits + this.stats.misses
    this.stats.hitRate = total > 0 ? (this.stats.hits / total) * 100 : 0
  }

  private startCleanup(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer)
    }

    this.cleanupTimer = setInterval(() => {
      this.cleanup()
    }, this.config.cleanupInterval)
  }

  private saveToStorage(): void {
    if (!this.config.enablePersistence || typeof window === 'undefined') {
      return
    }

    try {
      const data = {
        cache: Array.from(this.cache.entries()),
        accessOrder: this.accessOrder,
        stats: this.stats,
        timestamp: Date.now()
      }
      localStorage.setItem(this.config.storageKey, JSON.stringify(data))
    } catch (error) {
      this.log('Failed to save cache to storage:', error)
    }
  }

  private loadFromStorage(): void {
    if (!this.config.enablePersistence || typeof window === 'undefined') {
      return
    }

    try {
      const stored = localStorage.getItem(this.config.storageKey)
      if (!stored) return

      const data = JSON.parse(stored)
      if (!data.cache || !Array.isArray(data.cache)) return

      // Restore cache items (check expiration)
      const now = Date.now()
      let loaded = 0
      
      data.cache.forEach(([key, item]: [string, CacheItem]) => {
        if (!this.isExpired(item, now)) {
          this.cache.set(key, item)
          loaded++
        }
      })

      // Restore access order
      if (data.accessOrder && Array.isArray(data.accessOrder)) {
        this.accessOrder = data.accessOrder.filter(key => this.cache.has(key))
      }

      // Update stats
      this.stats.size = this.cache.size
      
      this.log(`Loaded ${loaded} items from storage`)
    } catch (error) {
      this.log('Failed to load cache from storage:', error)
    }
  }

  private log(...args: any[]): void {
    if (this.config.debug) {
      console.log('[Cache]', ...args)
    }
  }

  destroy(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer)
      this.cleanupTimer = null
    }
    this.clear()
    this.removeAllListeners()
  }
}

// Cache key builders
export const CacheKeys = {
  user: (id: string) => `user:${id}`,
  userProfile: (id: string) => `user:profile:${id}`,
  userPreferences: (id: string) => `user:preferences:${id}`,
  
  gift: (id: string) => `gift:${id}`,
  giftDetails: (id: string) => `gift:details:${id}`,
  giftReviews: (id: string) => `gift:reviews:${id}`,
  giftRecommendations: (userId: string) => `gift:recommendations:${userId}`,
  
  search: (query: string, filters?: string) => `search:${query}${filters ? `:${filters}` : ''}`,
  searchSuggestions: (query: string) => `search:suggestions:${query}`,
  
  social: (userId: string, type: string) => `social:${userId}:${type}`,
  socialFeed: (userId: string) => `social:feed:${userId}`,
  socialConnections: (userId: string) => `social:connections:${userId}`,
  
  gamification: (userId: string, type: string) => `gamification:${userId}:${type}`,
  leaderboard: (type: string) => `leaderboard:${type}`,
  
  analytics: (type: string, period: string) => `analytics:${type}:${period}`,
  
  system: (key: string) => `system:${key}`,
  config: (key: string) => `config:${key}`
}

// Cache tags for bulk invalidation
export const CacheTags = {
  USER: 'user',
  GIFT: 'gift',
  SEARCH: 'search',
  SOCIAL: 'social',
  GAMIFICATION: 'gamification',
  ANALYTICS: 'analytics',
  SYSTEM: 'system'
}

// Singleton instance
let cacheManager: CacheManager | null = null

export function createCacheManager(config?: CacheConfig): CacheManager {
  if (cacheManager) {
    cacheManager.destroy()
  }
  
  cacheManager = new CacheManager(config)
  return cacheManager
}

export function getCacheManager(): CacheManager | null {
  return cacheManager
}

// React hook for cache
export function useCache() {
  const [stats, setStats] = React.useState<CacheStats>({
    hits: 0,
    misses: 0,
    sets: 0,
    deletes: 0,
    evictions: 0,
    size: 0,
    hitRate: 0
  })

  React.useEffect(() => {
    if (!cacheManager) return

    const updateStats = () => {
      setStats(cacheManager!.getStats())
    }

    const handleCacheEvent = () => updateStats()

    cacheManager.on('set', handleCacheEvent)
    cacheManager.on('delete', handleCacheEvent)
    cacheManager.on('clear', handleCacheEvent)
    cacheManager.on('evict', handleCacheEvent)

    // Initial stats
    updateStats()

    return () => {
      cacheManager?.off('set', handleCacheEvent)
      cacheManager?.off('delete', handleCacheEvent)
      cacheManager?.off('clear', handleCacheEvent)
      cacheManager?.off('evict', handleCacheEvent)
    }
  }, [])

  const get = React.useCallback(<T>(key: string): T | null => {
    return cacheManager?.get<T>(key) || null
  }, [])

  const set = React.useCallback(<T>(key: string, value: T, options?: {
    ttl?: number
    tags?: string[]
    metadata?: Record<string, any>
  }) => {
    cacheManager?.set(key, value, options)
  }, [])

  const del = React.useCallback((key: string): boolean => {
    return cacheManager?.delete(key) || false
  }, [])

  const clear = React.useCallback(() => {
    cacheManager?.clear()
  }, [])

  const invalidateByTag = React.useCallback((tag: string): number => {
    return cacheManager?.invalidateByTag(tag) || 0
  }, [])

  return {
    stats,
    get,
    set,
    delete: del,
    clear,
    invalidateByTag,
    manager: cacheManager
  }
}

// Import React for the hook
import React from 'react'

export { CacheManager }
export type { CacheItem, CacheConfig, CacheStats }