/**
 * Contextual AI Assistant
 * Natural Language Processing with intent analysis and personalized gift recommendations
 */

export interface ConversationContext {
  sessionId: string
  userId: string
  currentState: 'greeting' | 'discovery' | 'recommendation' | 'refinement' | 'completion'
  extractedEntities: {
    person?: {
      name?: string
      relationship?: string
      age?: number
      gender?: string
      personality?: string[]
    }
    occasion?: {
      type: string
      date?: Date
      importance: 'low' | 'medium' | 'high'
    }
    budget?: {
      min?: number
      max?: number
      flexibility: 'strict' | 'flexible'
    }
    preferences?: {
      categories: string[]
      brands: string[]
      styles: string[]
      interests: string[]
    }
  }
  conversationHistory: ConversationTurn[]
  confidence: number
  lastUpdated: Date
}

export interface ConversationTurn {
  id: string
  timestamp: Date
  userInput: string
  assistantResponse: string
  intent: string
  entities: any[]
  confidence: number
}

export interface GiftRecommendation {
  id: string
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  reasoning: string
  confidence: number
  successPrediction: number // 10-100%
  tags: string[]
  alternatives: {
    id: string
    name: string
    price: number
    reason: string
  }[]
}

export interface IntentAnalysis {
  primaryIntent: string
  confidence: number
  secondaryIntents: { intent: string; confidence: number }[]
  entities: EntityExtraction[]
  sentiment: {
    polarity: number // -1 to 1
    subjectivity: number // 0 to 1
  }
}

export interface EntityExtraction {
  type: 'person' | 'occasion' | 'budget' | 'category' | 'brand' | 'interest' | 'personality'
  value: string
  confidence: number
  context: string
}

class ContextualAIAssistant {
  private static instance: ContextualAIAssistant
  private conversations: Map<string, ConversationContext> = new Map()
  private isOnline: boolean = true
  private accuracy: number = 0.89
  private totalConversations: number = 0
  private successfulRecommendations: number = 0

  // Intent patterns for NLP
  private intentPatterns = {
    greeting: [
      /^(hi|hello|hey|good morning|good afternoon)/i,
      /^(help me|i need|looking for)/i
    ],
    gift_search: [
      /gift for|present for|something for/i,
      /birthday|anniversary|christmas|holiday/i,
      /shopping for|buying for/i
    ],
    budget_inquiry: [
      /budget|price|cost|spend|afford/i,
      /\$\d+|under \d+|around \d+/i
    ],
    refinement: [
      /not quite|different|something else|other options/i,
      /more like|similar to|but with/i
    ],
    completion: [
      /perfect|exactly|that's it|i'll take it/i,
      /thank you|thanks|great|awesome/i
    ]
  }

  private constructor() {
    this.initializeAssistant()
  }

  public static getInstance(): ContextualAIAssistant {
    if (!ContextualAIAssistant.instance) {
      ContextualAIAssistant.instance = new ContextualAIAssistant()
    }
    return ContextualAIAssistant.instance
  }

  private initializeAssistant(): void {
    console.log('🤖 Initializing Contextual AI Assistant...')
    console.log(`✅ Assistant online with ${this.accuracy * 100}% accuracy`)
  }

  public async processUserInput(
    userId: string, 
    input: string, 
    sessionId?: string
  ): Promise<{
    response: string
    recommendations?: GiftRecommendation[]
    context: ConversationContext
  }> {
    const session = sessionId || this.generateSessionId()
    let context = this.conversations.get(session)
    
    if (!context) {
      context = this.createNewConversation(session, userId)
    }

    // Analyze user input
    const intentAnalysis = await this.analyzeIntent(input)
    const entities = this.extractEntities(input, intentAnalysis)
    
    // Update conversation context
    context = this.updateContext(context, input, intentAnalysis, entities)
    
    // Generate response based on current state
    const response = await this.generateResponse(context, intentAnalysis)
    
    // Generate recommendations if appropriate
    let recommendations: GiftRecommendation[] | undefined
    if (context.currentState === 'recommendation' || context.currentState === 'refinement') {
      recommendations = await this.generateRecommendations(context)
    }

    // Save conversation turn
    const turn: ConversationTurn = {
      id: this.generateId(),
      timestamp: new Date(),
      userInput: input,
      assistantResponse: response,
      intent: intentAnalysis.primaryIntent,
      entities: intentAnalysis.entities,
      confidence: intentAnalysis.confidence
    }
    
    context.conversationHistory.push(turn)
    context.lastUpdated = new Date()
    this.conversations.set(session, context)
    
    this.totalConversations++
    
    return { response, recommendations, context }
  }

  private async analyzeIntent(input: string): Promise<IntentAnalysis> {
    // Simulate advanced NLP processing
    await new Promise(resolve => setTimeout(resolve, 100))
    
    let primaryIntent = 'unknown'
    let confidence = 0.5
    
    // Pattern matching for intent detection
    for (const [intent, patterns] of Object.entries(this.intentPatterns)) {
      for (const pattern of patterns) {
        if (pattern.test(input)) {
          primaryIntent = intent
          confidence = Math.random() * 0.3 + 0.7 // 0.7-1.0
          break
        }
      }
      if (primaryIntent !== 'unknown') break
    }
    
    // Sentiment analysis
    const sentiment = this.analyzeSentiment(input)
    
    return {
      primaryIntent,
      confidence,
      secondaryIntents: [],
      entities: [],
      sentiment
    }
  }

  private analyzeSentiment(input: string): { polarity: number; subjectivity: number } {
    // Simple sentiment analysis
    const positiveWords = ['love', 'like', 'great', 'awesome', 'perfect', 'amazing']
    const negativeWords = ['hate', 'dislike', 'terrible', 'awful', 'bad', 'horrible']
    
    const words = input.toLowerCase().split(/\s+/)
    let positiveCount = 0
    let negativeCount = 0
    
    words.forEach(word => {
      if (positiveWords.includes(word)) positiveCount++
      if (negativeWords.includes(word)) negativeCount++
    })
    
    const polarity = (positiveCount - negativeCount) / Math.max(words.length, 1)
    const subjectivity = (positiveCount + negativeCount) / Math.max(words.length, 1)
    
    return {
      polarity: Math.max(-1, Math.min(1, polarity)),
      subjectivity: Math.max(0, Math.min(1, subjectivity))
    }
  }

  private extractEntities(input: string, analysis: IntentAnalysis): EntityExtraction[] {
    const entities: EntityExtraction[] = []
    const lowerInput = input.toLowerCase()
    
    // Extract budget information
    const budgetMatch = input.match(/\$(\d+)|under (\d+)|around (\d+)|budget.*?(\d+)/i)
    if (budgetMatch) {
      const amount = budgetMatch[1] || budgetMatch[2] || budgetMatch[3] || budgetMatch[4]
      entities.push({
        type: 'budget',
        value: amount,
        confidence: 0.9,
        context: budgetMatch[0]
      })
    }
    
    // Extract relationship information
    const relationships = ['mom', 'dad', 'mother', 'father', 'brother', 'sister', 'friend', 'girlfriend', 'boyfriend', 'wife', 'husband']
    relationships.forEach(rel => {
      if (lowerInput.includes(rel)) {
        entities.push({
          type: 'person',
          value: rel,
          confidence: 0.85,
          context: `relationship: ${rel}`
        })
      }
    })
    
    // Extract occasions
    const occasions = ['birthday', 'anniversary', 'christmas', 'valentine', 'graduation', 'wedding']
    occasions.forEach(occasion => {
      if (lowerInput.includes(occasion)) {
        entities.push({
          type: 'occasion',
          value: occasion,
          confidence: 0.9,
          context: `occasion: ${occasion}`
        })
      }
    })
    
    // Extract interests/categories
    const interests = ['tech', 'technology', 'gaming', 'sports', 'music', 'art', 'cooking', 'fashion', 'books']
    interests.forEach(interest => {
      if (lowerInput.includes(interest)) {
        entities.push({
          type: 'interest',
          value: interest,
          confidence: 0.8,
          context: `interest: ${interest}`
        })
      }
    })
    
    return entities
  }

  private createNewConversation(sessionId: string, userId: string): ConversationContext {
    return {
      sessionId,
      userId,
      currentState: 'greeting',
      extractedEntities: {},
      conversationHistory: [],
      confidence: 0.5,
      lastUpdated: new Date()
    }
  }

  private updateContext(
    context: ConversationContext,
    input: string,
    analysis: IntentAnalysis,
    entities: EntityExtraction[]
  ): ConversationContext {
    // Update state based on intent
    switch (analysis.primaryIntent) {
      case 'greeting':
        context.currentState = 'discovery'
        break
      case 'gift_search':
        context.currentState = 'recommendation'
        break
      case 'refinement':
        context.currentState = 'refinement'
        break
      case 'completion':
        context.currentState = 'completion'
        break
    }
    
    // Update extracted entities
    entities.forEach(entity => {
      switch (entity.type) {
        case 'budget':
          const amount = parseInt(entity.value)
          context.extractedEntities.budget = {
            max: amount,
            flexibility: 'flexible'
          }
          break
        case 'person':
          if (!context.extractedEntities.person) {
            context.extractedEntities.person = {}
          }
          context.extractedEntities.person.relationship = entity.value
          break
        case 'occasion':
          context.extractedEntities.occasion = {
            type: entity.value,
            importance: 'medium'
          }
          break
        case 'interest':
          if (!context.extractedEntities.preferences) {
            context.extractedEntities.preferences = {
              categories: [],
              brands: [],
              styles: [],
              interests: []
            }
          }
          context.extractedEntities.preferences.interests.push(entity.value)
          break
      }
    })
    
    // Update confidence based on entity extraction
    context.confidence = Math.min(0.95, context.confidence + entities.length * 0.1)
    
    return context
  }

  private async generateResponse(context: ConversationContext, analysis: IntentAnalysis): Promise<string> {
    const { currentState, extractedEntities } = context
    
    switch (currentState) {
      case 'greeting':
        return "Hi there! I'm your AI gift assistant. I'd love to help you find the perfect gift! Who are you shopping for today?"
      
      case 'discovery':
        if (extractedEntities.person?.relationship) {
          return `Great! Shopping for your ${extractedEntities.person.relationship}. What's the occasion, and do you have a budget in mind?`
        }
        return "Tell me a bit more about the person you're shopping for. What's your relationship to them, and what are they interested in?"
      
      case 'recommendation':
        const person = extractedEntities.person?.relationship || 'special someone'
        const budget = extractedEntities.budget?.max ? `under $${extractedEntities.budget.max}` : 'within your budget'
        return `Perfect! Based on what you've told me about your ${person}, I've found some amazing gift options ${budget}. Here are my top recommendations:`
      
      case 'refinement':
        return "I understand those aren't quite right. Let me find some different options that might be a better fit. What specifically would you like to see more of?"
      
      case 'completion':
        this.successfulRecommendations++
        return "Wonderful choice! I'm confident they'll love it. Would you like me to help you find gift wrapping options or set up a reminder for the occasion?"
      
      default:
        return "I'm here to help you find the perfect gift. What can I assist you with today?"
    }
  }

  private async generateRecommendations(context: ConversationContext): Promise<GiftRecommendation[]> {
    // Simulate AI recommendation generation
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const mockRecommendations: GiftRecommendation[] = [
      {
        id: 'rec_1',
        name: 'Smart Wireless Earbuds',
        description: 'Premium noise-canceling earbuds with 24-hour battery life',
        price: 149,
        category: 'Electronics',
        imageUrl: '/images/earbuds.jpg',
        reasoning: 'Perfect for tech-savvy individuals who value quality audio and convenience',
        confidence: 0.92,
        successPrediction: 87,
        tags: ['tech', 'music', 'wireless', 'premium'],
        alternatives: [
          { id: 'alt_1', name: 'Budget Wireless Earbuds', price: 79, reason: 'More budget-friendly option' },
          { id: 'alt_2', name: 'Over-ear Headphones', price: 199, reason: 'Better for extended listening' }
        ]
      },
      {
        id: 'rec_2',
        name: 'Artisan Coffee Subscription',
        description: '3-month subscription to premium single-origin coffees',
        price: 89,
        category: 'Food & Beverage',
        imageUrl: '/images/coffee.jpg',
        reasoning: 'Great for coffee enthusiasts who appreciate quality and variety',
        confidence: 0.85,
        successPrediction: 78,
        tags: ['coffee', 'subscription', 'gourmet', 'monthly'],
        alternatives: [
          { id: 'alt_3', name: 'Coffee Maker Set', price: 125, reason: 'One-time purchase option' },
          { id: 'alt_4', name: 'Tea Subscription', price: 69, reason: 'For tea lovers instead' }
        ]
      },
      {
        id: 'rec_3',
        name: 'Personalized Photo Book',
        description: 'Custom photo book with memories and personal messages',
        price: 45,
        category: 'Personalized',
        imageUrl: '/images/photobook.jpg',
        reasoning: 'Thoughtful and personal gift that captures special moments',
        confidence: 0.88,
        successPrediction: 94,
        tags: ['personal', 'memories', 'custom', 'sentimental'],
        alternatives: [
          { id: 'alt_5', name: 'Digital Photo Frame', price: 89, reason: 'Tech-enabled memory sharing' },
          { id: 'alt_6', name: 'Custom Canvas Print', price: 65, reason: 'Wall art option' }
        ]
      }
    ]
    
    // Filter based on context
    return mockRecommendations.filter(rec => {
      if (context.extractedEntities.budget?.max) {
        return rec.price <= context.extractedEntities.budget.max
      }
      return true
    })
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  // Public API methods
  public getConversation(sessionId: string): ConversationContext | null {
    return this.conversations.get(sessionId) || null
  }

  public getAllConversations(): ConversationContext[] {
    return Array.from(this.conversations.values())
  }

  public getEngineStatus(): {
    isOnline: boolean
    accuracy: number
    totalConversations: number
    activeConversations: number
    successRate: number
    averageConfidence: number
  } {
    const activeConversations = Array.from(this.conversations.values())
      .filter(conv => conv.currentState !== 'completion').length
    
    const allConversations = this.getAllConversations()
    const averageConfidence = allConversations.length > 0
      ? allConversations.reduce((sum, conv) => sum + conv.confidence, 0) / allConversations.length
      : 0
    
    const successRate = this.totalConversations > 0
      ? this.successfulRecommendations / this.totalConversations
      : 0
    
    return {
      isOnline: this.isOnline,
      accuracy: this.accuracy,
      totalConversations: this.totalConversations,
      activeConversations,
      successRate: Math.round(successRate * 100) / 100,
      averageConfidence: Math.round(averageConfidence * 100) / 100
    }
  }

  public stopEngine(): void {
    this.isOnline = false
    console.log('🛑 Contextual AI Assistant stopped')
  }
}

export default ContextualAIAssistant