/**
 * GIFLI AI Engines
 * Core artificial intelligence systems powering the platform
 */

export { default as BehavioralSyncEngine } from './behavioral-sync-engine'
export type { 
  PlatformData, 
  BehavioralProfile, 
  SyncStatus 
} from './behavioral-sync-engine'

export { default as SocialGraphEngine } from './social-graph-engine'
export type { 
  SocialNode, 
  GiftRecord, 
  SocialCluster, 
  InfluencePath, 
  SocialRecommendation 
} from './social-graph-engine'

export { default as ContextualAIAssistant } from './contextual-assistant'
export type { 
  ConversationContext, 
  ConversationTurn, 
  GiftRecommendation, 
  IntentAnalysis, 
  EntityExtraction 
} from './contextual-assistant'

// Initialize all AI engines
export const initializeAIEngines = () => {
  console.log('🚀 Initializing GIFLI AI Engines...')
  
  const behavioralEngine = BehavioralSyncEngine.getInstance()
  const socialEngine = SocialGraphEngine.getInstance()
  const assistantEngine = ContextualAIAssistant.getInstance()
  
  console.log('✅ All AI engines initialized successfully')
  
  return {
    behavioral: behavioralEngine,
    social: socialEngine,
    assistant: assistantEngine
  }
}

// Get status of all AI engines
export const getAIEnginesStatus = () => {
  const behavioral = BehavioralSyncEngine.getInstance().getEngineStatus()
  const social = SocialGraphEngine.getInstance().getEngineStatus()
  const assistant = ContextualAIAssistant.getInstance().getEngineStatus()
  
  return {
    behavioral,
    social,
    assistant,
    overall: {
      allOnline: behavioral.isOnline && social.isOnline && assistant.isOnline,
      averageAccuracy: (behavioral.accuracy + social.accuracy + assistant.accuracy) / 3,
      totalProcessed: behavioral.totalProfiles + social.totalNodes + assistant.totalConversations
    }
  }
}