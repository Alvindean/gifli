/**
 * Social Graph Intelligence Engine
 * Maps social networks and analyzes relationship strengths for personalized recommendations
 */

export interface SocialNode {
  userId: string
  name: string
  relationshipType: 'friend' | 'family' | 'colleague' | 'acquaintance'
  relationshipStrength: number // 0-1 scale
  sharedInterests: string[]
  giftHistory: {
    given: GiftRecord[]
    received: GiftRecord[]
  }
  influenceScore: number
  trustLevel: number
}

export interface GiftRecord {
  giftId: string
  giftName: string
  category: string
  price: number
  occasion: string
  rating: number
  date: Date
}

export interface SocialCluster {
  clusterId: string
  name: string
  type: 'Tech Enthusiasts' | 'Lifestyle Creators' | 'Family Oriented' | 'Professional Network' | 'Hobby Group'
  members: string[]
  commonInterests: string[]
  averageSpending: number
  trendAdoption: 'early_adopter' | 'mainstream' | 'late_adopter'
  influence: number
}

export interface InfluencePath {
  fromUserId: string
  toUserId: string
  path: string[]
  strength: number
  hops: number
}

export interface SocialRecommendation {
  giftId: string
  giftName: string
  reason: string
  confidence: number
  socialProof: {
    friendsWhoLiked: string[]
    clusterPopularity: number
    influencerEndorsement?: string
  }
}

class SocialGraphIntelligenceEngine {
  private static instance: SocialGraphIntelligenceEngine
  private socialGraph: Map<string, SocialNode[]> = new Map()
  private clusters: Map<string, SocialCluster> = new Map()
  private influencePaths: Map<string, InfluencePath[]> = new Map()
  private isLearning: boolean = true
  private analysisInterval: NodeJS.Timeout | null = null

  private constructor() {
    this.initializeEngine()
  }

  public static getInstance(): SocialGraphIntelligenceEngine {
    if (!SocialGraphIntelligenceEngine.instance) {
      SocialGraphIntelligenceEngine.instance = new SocialGraphIntelligenceEngine()
    }
    return SocialGraphIntelligenceEngine.instance
  }

  private initializeEngine(): void {
    console.log('🕸️ Initializing Social Graph Intelligence Engine...')
    this.generateMockSocialData()
    this.startContinuousAnalysis()
  }

  private generateMockSocialData(): void {
    // Generate mock social network data
    const users = ['user_123', 'alice_456', 'bob_789', 'carol_012', 'dave_345']
    
    users.forEach(userId => {
      const connections = this.generateMockConnections(userId, users)
      this.socialGraph.set(userId, connections)
    })

    // Generate social clusters
    this.generateMockClusters()
    
    // Calculate influence paths
    this.calculateInfluencePaths()
  }

  private generateMockConnections(userId: string, allUsers: string[]): SocialNode[] {
    const relationshipTypes = ['friend', 'family', 'colleague', 'acquaintance'] as const
    const interests = ['technology', 'fashion', 'sports', 'music', 'travel', 'cooking', 'gaming', 'art']
    const occasions = ['birthday', 'anniversary', 'holiday', 'graduation', 'promotion']
    
    return allUsers
      .filter(id => id !== userId)
      .slice(0, Math.floor(Math.random() * 4) + 2)
      .map(connectedUserId => {
        const relationshipType = relationshipTypes[Math.floor(Math.random() * relationshipTypes.length)]
        const sharedInterests = interests.slice(0, Math.floor(Math.random() * 3) + 1)
        
        return {
          userId: connectedUserId,
          name: `User ${connectedUserId.split('_')[1]}`,
          relationshipType,
          relationshipStrength: Math.random() * 0.8 + 0.2, // 0.2 to 1.0
          sharedInterests,
          giftHistory: {
            given: this.generateMockGiftHistory(occasions),
            received: this.generateMockGiftHistory(occasions)
          },
          influenceScore: Math.random() * 0.9 + 0.1,
          trustLevel: Math.random() * 0.8 + 0.2
        }
      })
  }

  private generateMockGiftHistory(occasions: string[]): GiftRecord[] {
    const giftNames = [
      'Wireless Headphones', 'Coffee Maker', 'Book Set', 'Smart Watch',
      'Perfume', 'Gaming Mouse', 'Plant', 'Chocolate Box'
    ]
    const categories = ['electronics', 'home', 'books', 'beauty', 'gaming', 'lifestyle']
    
    return Array.from({ length: Math.floor(Math.random() * 3) + 1 }, (_, i) => ({
      giftId: `gift_${Math.random().toString(36).substr(2, 9)}`,
      giftName: giftNames[Math.floor(Math.random() * giftNames.length)],
      category: categories[Math.floor(Math.random() * categories.length)],
      price: Math.floor(Math.random() * 200) + 20,
      occasion: occasions[Math.floor(Math.random() * occasions.length)],
      rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
      date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000)
    }))
  }

  private generateMockClusters(): void {
    const clusterTypes = [
      'Tech Enthusiasts',
      'Lifestyle Creators', 
      'Family Oriented',
      'Professional Network',
      'Hobby Group'
    ] as const
    
    const allUsers = Array.from(this.socialGraph.keys())
    
    clusterTypes.forEach((type, index) => {
      const clusterId = `cluster_${index}`
      const members = allUsers.slice(0, Math.floor(Math.random() * 3) + 2)
      
      this.clusters.set(clusterId, {
        clusterId,
        name: `${type} Group ${index + 1}`,
        type,
        members,
        commonInterests: this.getCommonInterests(members),
        averageSpending: Math.floor(Math.random() * 300) + 100,
        trendAdoption: ['early_adopter', 'mainstream', 'late_adopter'][Math.floor(Math.random() * 3)] as any,
        influence: Math.random() * 0.8 + 0.2
      })
    })
  }

  private getCommonInterests(members: string[]): string[] {
    const allInterests = new Set<string>()
    
    members.forEach(memberId => {
      const connections = this.socialGraph.get(memberId) || []
      connections.forEach(conn => {
        conn.sharedInterests.forEach(interest => allInterests.add(interest))
      })
    })
    
    return Array.from(allInterests).slice(0, 5)
  }

  private calculateInfluencePaths(): void {
    const allUsers = Array.from(this.socialGraph.keys())
    
    allUsers.forEach(userId => {
      const paths = this.findInfluencePaths(userId, 2) // 2-hop analysis
      this.influencePaths.set(userId, paths)
    })
  }

  private findInfluencePaths(startUserId: string, maxHops: number): InfluencePath[] {
    const paths: InfluencePath[] = []
    const visited = new Set<string>()
    
    const dfs = (currentUserId: string, targetUserId: string, path: string[], hops: number, strength: number) => {
      if (hops > maxHops || visited.has(currentUserId)) return
      
      visited.add(currentUserId)
      
      const connections = this.socialGraph.get(currentUserId) || []
      
      connections.forEach(connection => {
        const newPath = [...path, connection.userId]
        const newStrength = strength * connection.relationshipStrength
        
        if (connection.userId === targetUserId) {
          paths.push({
            fromUserId: startUserId,
            toUserId: targetUserId,
            path: newPath,
            strength: newStrength,
            hops: hops + 1
          })
        } else if (hops < maxHops) {
          dfs(connection.userId, targetUserId, newPath, hops + 1, newStrength)
        }
      })
      
      visited.delete(currentUserId)
    }
    
    const allUsers = Array.from(this.socialGraph.keys())
    allUsers.forEach(targetUser => {
      if (targetUser !== startUserId) {
        dfs(startUserId, targetUser, [], 0, 1.0)
      }
    })
    
    return paths.sort((a, b) => b.strength - a.strength).slice(0, 10)
  }

  private startContinuousAnalysis(): void {
    this.analysisInterval = setInterval(() => {
      this.updateSocialInsights()
    }, 10000) // Update every 10 seconds
  }

  private updateSocialInsights(): void {
    // Simulate continuous learning and updates
    console.log('🧠 Updating social graph insights...')
    
    // Update relationship strengths based on recent interactions
    this.socialGraph.forEach((connections, userId) => {
      connections.forEach(connection => {
        // Simulate relationship strength changes
        const change = (Math.random() - 0.5) * 0.02 // Small random changes
        connection.relationshipStrength = Math.max(0.1, Math.min(1.0, connection.relationshipStrength + change))
      })
    })
  }

  // Public API methods
  public getSocialConnections(userId: string): SocialNode[] {
    return this.socialGraph.get(userId) || []
  }

  public getUserClusters(userId: string): SocialCluster[] {
    return Array.from(this.clusters.values())
      .filter(cluster => cluster.members.includes(userId))
  }

  public getInfluencePaths(userId: string): InfluencePath[] {
    return this.influencePaths.get(userId) || []
  }

  public generateSocialRecommendations(userId: string, giftCategory?: string): SocialRecommendation[] {
    const connections = this.getSocialConnections(userId)
    const clusters = this.getUserClusters(userId)
    
    // Mock recommendations based on social graph
    const recommendations: SocialRecommendation[] = [
      {
        giftId: 'rec_1',
        giftName: 'Smart Fitness Tracker',
        reason: '3 friends in your Tech Enthusiasts cluster recently purchased similar items',
        confidence: 0.87,
        socialProof: {
          friendsWhoLiked: connections.slice(0, 3).map(c => c.name),
          clusterPopularity: 0.75,
          influencerEndorsement: 'Recommended by Alice (high influence score)'
        }
      },
      {
        giftId: 'rec_2',
        giftName: 'Artisan Coffee Subscription',
        reason: 'Popular among your close family connections',
        confidence: 0.92,
        socialProof: {
          friendsWhoLiked: connections.filter(c => c.relationshipType === 'family').map(c => c.name),
          clusterPopularity: 0.68
        }
      }
    ]
    
    return recommendations
  }

  public findSimilarUsers(userId: string): string[] {
    const userConnections = this.getSocialConnections(userId)
    const userClusters = this.getUserClusters(userId)
    
    // Find users with similar interests and social patterns
    const similarUsers = new Set<string>()
    
    userClusters.forEach(cluster => {
      cluster.members.forEach(memberId => {
        if (memberId !== userId) {
          similarUsers.add(memberId)
        }
      })
    })
    
    return Array.from(similarUsers).slice(0, 5)
  }

  public getEngineStatus(): {
    isLearning: boolean
    totalUsers: number
    totalConnections: number
    clustersIdentified: number
    averageClusterSize: number
    networkDensity: number
  } {
    const totalUsers = this.socialGraph.size
    const totalConnections = Array.from(this.socialGraph.values())
      .reduce((sum, connections) => sum + connections.length, 0)
    const clustersCount = this.clusters.size
    const averageClusterSize = clustersCount > 0 
      ? Array.from(this.clusters.values()).reduce((sum, c) => sum + c.members.length, 0) / clustersCount
      : 0
    
    return {
      isLearning: this.isLearning,
      totalUsers,
      totalConnections,
      clustersIdentified: clustersCount,
      averageClusterSize: Math.round(averageClusterSize * 10) / 10,
      networkDensity: totalUsers > 0 ? totalConnections / (totalUsers * (totalUsers - 1)) : 0
    }
  }

  public stopEngine(): void {
    if (this.analysisInterval) {
      clearInterval(this.analysisInterval)
      this.analysisInterval = null
    }
    this.isLearning = false
    console.log('🛑 Social Graph Intelligence Engine stopped')
  }
}

export default SocialGraphIntelligenceEngine