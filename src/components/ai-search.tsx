'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Search, Sparkles, MessageCircle, Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion, AnimatePresence } from 'framer-motion'
import { ContextualAIAssistant, type GiftRecommendation, type ConversationContext } from '@/lib/ai/contextual-assistant'

interface AISearchProps {
  onRecommendations?: (recommendations: GiftRecommendation[]) => void
  className?: string
}

interface ChatMessage {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  recommendations?: GiftRecommendation[]
}

export default function AISearch({ onRecommendations, className = '' }: AISearchProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [currentContext, setCurrentContext] = useState<ConversationContext | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  
  const assistant = ContextualAIAssistant.getInstance()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isExpanded])

  const handleSearch = async (query: string) => {
    if (!query.trim() || isLoading) return

    setIsLoading(true)
    
    // Add user message
    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      type: 'user',
      content: query,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setSearchQuery('')

    try {
      // Process with AI assistant
      const result = await assistant.processUserInput(
        'user_123', // In real app, this would be the actual user ID
        query,
        currentContext?.sessionId
      )

      // Add assistant response
      const assistantMessage: ChatMessage = {
        id: `assistant_${Date.now()}`,
        type: 'assistant',
        content: result.response,
        timestamp: new Date(),
        recommendations: result.recommendations
      }

      setMessages(prev => [...prev, assistantMessage])
      setCurrentContext(result.context)

      // Pass recommendations to parent component
      if (result.recommendations && onRecommendations) {
        onRecommendations(result.recommendations)
      }

    } catch (error) {
      console.error('AI Search error:', error)
      
      const errorMessage: ChatMessage = {
        id: `error_${Date.now()}`,
        type: 'assistant',
        content: "I'm sorry, I encountered an issue processing your request. Please try again!",
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSearch(searchQuery)
    }
  }

  const startNewConversation = () => {
    setMessages([])
    setCurrentContext(null)
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      type: 'assistant',
      content: "Hi there! I'm your AI gift assistant. I'd love to help you find the perfect gift! Who are you shopping for today?",
      timestamp: new Date()
    }
    setMessages([welcomeMessage])
  }

  if (!isExpanded) {
    return (
      <motion.div 
        className={`relative ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Ask AI: 'Find a gift for my tech-savvy brother under $100'"
            className="pl-12 pr-12 h-14 text-lg bg-white/90 backdrop-blur-sm border-2 border-purple-200 focus:border-purple-400 rounded-2xl shadow-lg transition-all duration-300 group-hover:shadow-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            onKeyPress={handleKeyPress}
          />
          <Button
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl"
            onClick={() => handleSearch(searchQuery)}
            disabled={!searchQuery.trim() || isLoading}
          >
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Quick suggestions */}
        <motion.div 
          className="mt-4 flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {[
            "Gift for mom under $50",
            "Tech gifts for teenagers",
            "Anniversary gift ideas",
            "Birthday surprise for best friend"
          ].map((suggestion, index) => (
            <Badge
              key={index}
              variant="outline"
              className="cursor-pointer hover:bg-purple-50 hover:border-purple-300 transition-colors px-3 py-1"
              onClick={() => {
                setSearchQuery(suggestion)
                setIsExpanded(true)
              }}
            >
              {suggestion}
            </Badge>
          ))}
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="bg-white/95 backdrop-blur-sm border-2 border-purple-200 shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-full">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-semibold">AI Gift Assistant</CardTitle>
                <p className="text-purple-100 text-sm">Powered by advanced AI • Always learning</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 rounded-xl"
                onClick={startNewConversation}
              >
                New Chat
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20 rounded-xl"
                onClick={() => setIsExpanded(false)}
              >
                ✕
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            <AnimatePresence>
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl inline-block">
                    <Sparkles className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <p className="text-gray-600 font-medium">Start a conversation to get personalized gift recommendations!</p>
                    <p className="text-gray-500 text-sm mt-1">Try: "I need a gift for my sister who loves art"</p>
                  </div>
                </motion.div>
              )}
              
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-gray-100'} rounded-2xl p-3`}>
                    <p className="text-sm">{message.content}</p>
                    
                    {/* Recommendations */}
                    {message.recommendations && message.recommendations.length > 0 && (
                      <div className="mt-3 space-y-2">
                        <p className="text-xs font-semibold text-gray-600">Recommendations:</p>
                        {message.recommendations.slice(0, 2).map((rec) => (
                          <div key={rec.id} className="bg-white rounded-xl p-3 border border-gray-200">
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-semibold text-gray-800 text-sm">{rec.name}</h4>
                              <Badge variant="secondary" className="text-xs">${rec.price}</Badge>
                            </div>
                            <p className="text-xs text-gray-600 mb-2">{rec.description}</p>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">{rec.category}</Badge>
                              <span className="text-xs text-green-600 font-medium">{rec.successPrediction}% match</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-gray-100 rounded-2xl p-3 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-purple-500" />
                  <span className="text-sm text-gray-600">AI is thinking...</span>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input Area */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                placeholder="Type your message..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 rounded-xl border-gray-300 focus:border-purple-400"
                disabled={isLoading}
              />
              <Button
                onClick={() => handleSearch(searchQuery)}
                disabled={!searchQuery.trim() || isLoading}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl px-4"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}