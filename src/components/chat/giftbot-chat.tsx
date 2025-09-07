"use client"

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Gift, 
  Heart, 
  Star, 
  Zap,
  MessageCircle,
  Mic,
  MicOff,
  Image,
  Paperclip,
  MoreHorizontal,
  ThumbsUp,
  ThumbsDown,
  Copy,
  RefreshCw,
  X
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

interface ChatMessage {
  id: string
  type: 'user' | 'bot'
  content: string
  timestamp: number
  suggestions?: string[]
  giftRecommendations?: GiftRecommendation[]
  sentiment?: 'positive' | 'neutral' | 'negative'
  confidence?: number
  metadata?: {
    intent?: string
    entities?: Array<{ type: string; value: string; confidence: number }>
    context?: string
  }
}

interface GiftRecommendation {
  id: string
  name: string
  price: number
  image: string
  rating: number
  category: string
  reason: string
  confidence: number
}

interface GiftBotChatProps {
  isOpen?: boolean
  onClose?: () => void
  className?: string
  showHeader?: boolean
  maxHeight?: string
}

const GiftBotChat: React.FC<GiftBotChatProps> = ({
  isOpen = true,
  onClose,
  className = '',
  showHeader = true,
  maxHeight = '600px'
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [conversationContext, setConversationContext] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Mock NLP processing
  const processNLP = (text: string) => {
    const intents = {
      'gift_search': ['find', 'search', 'looking for', 'need', 'want', 'gift', 'present'],
      'recommendation': ['recommend', 'suggest', 'advice', 'help', 'what should'],
      'price_inquiry': ['price', 'cost', 'expensive', 'cheap', 'budget'],
      'category_filter': ['electronics', 'jewelry', 'books', 'clothing', 'home'],
      'greeting': ['hello', 'hi', 'hey', 'good morning', 'good afternoon']
    }

    const entities = [
      { type: 'person', patterns: ['mom', 'dad', 'wife', 'husband', 'friend', 'colleague'] },
      { type: 'occasion', patterns: ['birthday', 'anniversary', 'christmas', 'valentine', 'graduation'] },
      { type: 'age_group', patterns: ['teen', 'adult', 'senior', 'child', 'baby'] },
      { type: 'price_range', patterns: ['under $50', 'under $100', 'expensive', 'cheap', 'budget'] }
    ]

    let detectedIntent = 'general'
    let detectedEntities: Array<{ type: string; value: string; confidence: number }> = []
    let confidence = 0.8

    const lowerText = text.toLowerCase()

    // Detect intent
    for (const [intent, keywords] of Object.entries(intents)) {
      if (keywords.some(keyword => lowerText.includes(keyword))) {
        detectedIntent = intent
        break
      }
    }

    // Extract entities
    entities.forEach(entity => {
      entity.patterns.forEach(pattern => {
        if (lowerText.includes(pattern)) {
          detectedEntities.push({
            type: entity.type,
            value: pattern,
            confidence: Math.random() * 0.3 + 0.7
          })
        }
      })
    })

    return {
      intent: detectedIntent,
      entities: detectedEntities,
      confidence,
      context: conversationContext.join(' ')
    }
  }

  // Generate bot response based on NLP analysis
  const generateBotResponse = (userMessage: string, nlpData: any): ChatMessage => {
    const responses = {
      greeting: [
        "Hello! I'm GiftBot, your AI gift assistant. How can I help you find the perfect gift today?",
        "Hi there! Ready to discover some amazing gifts? What's the occasion?",
        "Hey! I'm here to help you find thoughtful gifts. What are you looking for?"
      ],
      gift_search: [
        "I'd love to help you find the perfect gift! Can you tell me more about the recipient?",
        "Great! Let me search for some gift ideas. Who is this gift for?",
        "I'm on it! What's the occasion and who's the lucky recipient?"
      ],
      recommendation: [
        "Based on what you've told me, here are some personalized recommendations:",
        "I've analyzed your preferences and found some perfect matches:",
        "Here are my top picks tailored just for you:"
      ],
      price_inquiry: [
        "I can help you find gifts within your budget. What's your price range?",
        "Let's find something perfect within your budget. How much are you looking to spend?",
        "Budget-friendly options coming right up! What's your target price?"
      ],
      general: [
        "I'm here to help with all your gifting needs! What would you like to know?",
        "Feel free to ask me anything about gifts, occasions, or recommendations!",
        "How can I assist you with finding the perfect gift today?"
      ]
    }

    const responseOptions = responses[nlpData.intent as keyof typeof responses] || responses.general
    const selectedResponse = responseOptions[Math.floor(Math.random() * responseOptions.length)]

    // Generate mock gift recommendations for certain intents
    let giftRecommendations: GiftRecommendation[] = []
    if (['gift_search', 'recommendation'].includes(nlpData.intent)) {
      giftRecommendations = [
        {
          id: '1',
          name: 'Wireless Noise-Canceling Headphones',
          price: 299.99,
          image: '/api/placeholder/150/150',
          rating: 4.8,
          category: 'Electronics',
          reason: 'Perfect for music lovers and frequent travelers',
          confidence: 0.92
        },
        {
          id: '2',
          name: 'Personalized Photo Album',
          price: 49.99,
          image: '/api/placeholder/150/150',
          rating: 4.9,
          category: 'Personal',
          reason: 'Thoughtful and sentimental gift for special occasions',
          confidence: 0.88
        },
        {
          id: '3',
          name: 'Smart Fitness Watch',
          price: 199.99,
          image: '/api/placeholder/150/150',
          rating: 4.7,
          category: 'Health & Fitness',
          reason: 'Great for health-conscious individuals',
          confidence: 0.85
        }
      ]
    }

    // Generate suggestions for follow-up questions
    const suggestions = [
      "Show me more options",
      "What's trending now?",
      "Find gifts under $100",
      "Gifts for special occasions"
    ]

    return {
      id: `bot_${Date.now()}`,
      type: 'bot',
      content: selectedResponse,
      timestamp: Date.now(),
      suggestions: Math.random() > 0.5 ? suggestions.slice(0, 2) : undefined,
      giftRecommendations: giftRecommendations.length > 0 ? giftRecommendations : undefined,
      sentiment: 'positive',
      confidence: nlpData.confidence,
      metadata: nlpData
    }
  }

  // Initialize with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: 'welcome',
        type: 'bot',
        content: "Hi! I'm GiftBot, your AI-powered gift assistant. I can help you find the perfect gifts using advanced natural language processing. What are you looking for today?",
        timestamp: Date.now(),
        suggestions: [
          "Find a birthday gift",
          "Gifts for mom",
          "Under $50 gifts",
          "What's trending?"
        ],
        sentiment: 'positive',
        confidence: 1.0
      }
      setMessages([welcomeMessage])
    }
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Handle sending messages
  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    // Add user message
    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      type: 'user',
      content: content.trim(),
      timestamp: Date.now()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Update conversation context
    setConversationContext(prev => [...prev.slice(-4), content.trim()])

    // Process with NLP
    const nlpData = processNLP(content)

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))

    // Generate and add bot response
    const botResponse = generateBotResponse(content, nlpData)
    setMessages(prev => [...prev, botResponse])
    setIsTyping(false)
  }

  // Handle suggestion clicks
  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  // Handle voice input (mock)
  const handleVoiceInput = () => {
    setIsListening(!isListening)
    if (!isListening) {
      // Mock voice recognition
      setTimeout(() => {
        setInputValue("I'm looking for a birthday gift for my mom")
        setIsListening(false)
      }, 3000)
    }
  }

  // Handle message actions
  const handleMessageAction = (messageId: string, action: 'like' | 'dislike' | 'copy') => {
    const message = messages.find(m => m.id === messageId)
    if (!message) return

    switch (action) {
      case 'copy':
        navigator.clipboard.writeText(message.content)
        break
      case 'like':
      case 'dislike':
        // Handle feedback
        console.log(`User ${action}d message:`, messageId)
        break
    }
  }

  if (!isOpen) return null

  return (
    <TooltipProvider>
      <Card className={`flex flex-col ${className}`} style={{ maxHeight }}>
        {showHeader && (
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="flex items-center gap-2">
              <div className="relative">
                <Bot className="w-6 h-6 text-primary" />
                <Sparkles className="w-3 h-3 absolute -top-1 -right-1 text-yellow-500" />
              </div>
              GiftBot AI
              <Badge variant="secondary" className="text-xs">
                NLP Powered
              </Badge>
            </CardTitle>
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            )}
          </CardHeader>
        )}

        <CardContent className="flex flex-col flex-1 p-0">
          {/* Messages */}
          <ScrollArea className="flex-1 px-4">
            <div className="space-y-4 py-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.type === 'bot' && (
                      <Avatar className="w-8 h-8 mt-1">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          <Bot className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}

                    <div className={`max-w-[80%] ${message.type === 'user' ? 'order-first' : ''}`}>
                      <div className={`rounded-lg p-3 ${message.type === 'user' 
                        ? 'bg-primary text-primary-foreground ml-auto' 
                        : 'bg-muted'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                        
                        {message.metadata && (
                          <div className="mt-2 pt-2 border-t border-border/50">
                            <div className="flex items-center gap-2 text-xs opacity-70">
                              <Zap className="w-3 h-3" />
                              Intent: {message.metadata.intent}
                              {message.confidence && (
                                <Badge variant="outline" className="text-xs px-1 py-0">
                                  {Math.round(message.confidence * 100)}%
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Gift Recommendations */}
                      {message.giftRecommendations && (
                        <div className="mt-3 space-y-2">
                          <p className="text-xs font-medium text-muted-foreground">Recommended Gifts:</p>
                          <div className="grid gap-2">
                            {message.giftRecommendations.map((gift) => (
                              <motion.div
                                key={gift.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex items-center gap-3 p-2 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer"
                              >
                                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                                  <Gift className="w-6 h-6 text-muted-foreground" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">{gift.name}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-sm font-semibold text-primary">${gift.price}</span>
                                    <div className="flex items-center gap-1">
                                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                      <span className="text-xs text-muted-foreground">{gift.rating}</span>
                                    </div>
                                  </div>
                                  <p className="text-xs text-muted-foreground mt-1 truncate">{gift.reason}</p>
                                </div>
                                <Badge variant="outline" className="text-xs">
                                  {Math.round(gift.confidence * 100)}%
                                </Badge>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Suggestions */}
                      {message.suggestions && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {message.suggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="text-xs h-7"
                              onClick={() => handleSuggestionClick(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      )}

                      {/* Message Actions */}
                      {message.type === 'bot' && (
                        <div className="flex items-center gap-1 mt-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => handleMessageAction(message.id, 'like')}
                              >
                                <ThumbsUp className="w-3 h-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Helpful</TooltipContent>
                          </Tooltip>
                          
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => handleMessageAction(message.id, 'dislike')}
                              >
                                <ThumbsDown className="w-3 h-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Not helpful</TooltipContent>
                          </Tooltip>
                          
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={() => handleMessageAction(message.id, 'copy')}
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Copy</TooltipContent>
                          </Tooltip>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-muted-foreground">
                          {new Date(message.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>

                    {message.type === 'user' && (
                      <Avatar className="w-8 h-8 mt-1">
                        <AvatarFallback>
                          <User className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3 justify-start"
                >
                  <Avatar className="w-8 h-8 mt-1">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex items-center gap-1">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span className="text-xs text-muted-foreground ml-2">GiftBot is thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <Separator />

          {/* Input Area */}
          <div className="p-4">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask me about gifts, occasions, or get personalized recommendations..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage(inputValue)
                    }
                  }}
                  disabled={isTyping}
                  className="pr-20"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={handleVoiceInput}
                      >
                        {isListening ? (
                          <MicOff className="w-4 h-4 text-red-500" />
                        ) : (
                          <Mic className="w-4 h-4" />
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Voice input</TooltipContent>
                  </Tooltip>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <Paperclip className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>
                        <Image className="w-4 h-4 mr-2" />
                        Upload Image
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Gift className="w-4 h-4 mr-2" />
                        Share Wishlist
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
              
              <Button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                size="sm"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"
              >
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                Listening... Speak now
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}

export default GiftBotChat