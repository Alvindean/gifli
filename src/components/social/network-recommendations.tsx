"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Users, 
  Gift, 
  Heart, 
  Star,
  TrendingUp,
  UserPlus,
  Share2,
  Eye,
  ShoppingBag,
  Calendar,
  MapPin,
  Sparkles,
  Target,
  Clock,
  Filter,
  RefreshCw,
  ThumbsUp,
  MessageCircle
} from 'lucide-react'

interface NetworkRecommendation {
  id: string
  gift: {
    name: string
    description: string
    price: number
    category: string
    image: string
    rating: number
    reviews: number
  }
  recommendedBy: {
    name: string
    avatar: string
    relationship: string
    mutualConnections: number
  }
  recipient: {
    name: string
    relationship: string
    interests: string[]
    upcomingEvents: string[]
  }
  reason: string
  confidence: number
  popularity: {
    trending: boolean
    recentPurchases: number
    successRate: number
  }
  timestamp: string
  tags: string[]
}

interface SocialInsight {
  id: string
  type: 'trending' | 'popular' | 'seasonal' | 'personal'
  title: string
  description: string
  data: {
    value: string
    change: string
  }
  icon: React.ReactNode
  color: string
}

interface NetworkRecommendationsProps {
  className?: string
}

const mockRecommendations: NetworkRecommendation[] = [
  {
    id: '1',
    gift: {
      name: 'Artisan Coffee Subscription',
      description: 'Premium single-origin coffee delivered monthly from small-batch roasters',
      price: 89,
      category: 'Food & Beverage',
      image: '/gifts/coffee-subscription.jpg',
      rating: 4.8,
      reviews: 342
    },
    recommendedBy: {
      name: 'Sarah Johnson',
      avatar: '/avatars/sarah.jpg',
      relationship: 'Close Friend',
      mutualConnections: 12
    },
    recipient: {
      name: 'Dad',
      relationship: 'Father',
      interests: ['coffee', 'reading', 'cooking'],
      upcomingEvents: ['Birthday - Feb 15']
    },
    reason: 'Sarah gave this to her father last year and he loved it. Your dad has similar interests in coffee and cooking.',
    confidence: 92,
    popularity: {
      trending: true,
      recentPurchases: 47,
      successRate: 94
    },
    timestamp: '2024-01-16T10:30:00Z',
    tags: ['trending', 'highly-rated', 'subscription']
  },
  {
    id: '2',
    gift: {
      name: 'Smart Plant Care System',
      description: 'AI-powered plant monitoring with automated watering and growth tracking',
      price: 149,
      category: 'Home & Garden',
      image: '/gifts/plant-care.jpg',
      rating: 4.6,
      reviews: 189
    },
    recommendedBy: {
      name: 'Michael Chen',
      avatar: '/avatars/michael.jpg',
      relationship: 'Colleague',
      mutualConnections: 8
    },
    recipient: {
      name: 'Emma',
      relationship: 'Sister',
      interests: ['plants', 'technology', 'sustainability'],
      upcomingEvents: ['Housewarming - Jan 28']
    },
    reason: 'Michael\'s sister has a similar profile - loves plants but travels frequently. This solved her plant care challenges perfectly.',
    confidence: 87,
    popularity: {
      trending: false,
      recentPurchases: 23,
      successRate: 89
    },
    timestamp: '2024-01-15T14:20:00Z',
    tags: ['tech-savvy', 'practical', 'eco-friendly']
  },
  {
    id: '3',
    gift: {
      name: 'Personalized Star Map',
      description: 'Custom constellation map showing the stars on any special date and location',
      price: 45,
      category: 'Personalized',
      image: '/gifts/star-map.jpg',
      rating: 4.9,
      reviews: 567
    },
    recommendedBy: {
      name: 'Lisa Wang',
      avatar: '/avatars/lisa.jpg',
      relationship: 'Family Friend',
      mutualConnections: 15
    },
    recipient: {
      name: 'Alex',
      relationship: 'Partner',
      interests: ['astronomy', 'romance', 'art'],
      upcomingEvents: ['Anniversary - Feb 14']
    },
    reason: 'Lisa created one for her anniversary and it was incredibly meaningful. Perfect for romantic occasions with personal significance.',
    confidence: 95,
    popularity: {
      trending: true,
      recentPurchases: 89,
      successRate: 97
    },
    timestamp: '2024-01-14T16:45:00Z',
    tags: ['romantic', 'personalized', 'meaningful']
  }
]

const mockInsights: SocialInsight[] = [
  {
    id: '1',
    type: 'trending',
    title: 'Trending in Your Network',
    description: 'Experience gifts are 40% more popular this month',
    data: {
      value: '40%',
      change: '+15% vs last month'
    },
    icon: <TrendingUp className="h-5 w-5" />,
    color: 'text-green-600'
  },
  {
    id: '2',
    type: 'popular',
    title: 'Popular with Similar Profiles',
    description: 'Tech accessories are highly rated by your connections',
    data: {
      value: '4.7★',
      change: 'Average rating'
    },
    icon: <Star className="h-5 w-5" />,
    color: 'text-yellow-600'
  },
  {
    id: '3',
    type: 'seasonal',
    title: 'Seasonal Favorites',
    description: 'Cozy home items perfect for winter gifting',
    data: {
      value: '67%',
      change: 'Success rate'
    },
    icon: <Gift className="h-5 w-5" />,
    color: 'text-blue-600'
  },
  {
    id: '4',
    type: 'personal',
    title: 'Based on Your History',
    description: 'Personalized gifts align with your giving style',
    data: {
      value: '92%',
      change: 'Match score'
    },
    icon: <Target className="h-5 w-5" />,
    color: 'text-purple-600'
  }
]

export function NetworkRecommendations({ className }: NetworkRecommendationsProps) {
  const [activeTab, setActiveTab] = useState('all')
  const [selectedRecommendation, setSelectedRecommendation] = useState<NetworkRecommendation | null>(null)
  const [filterBy, setFilterBy] = useState('confidence')

  const handleSaveRecommendation = (id: string) => {
    console.log('Saving recommendation:', id)
  }

  const handleViewGift = (recommendation: NetworkRecommendation) => {
    setSelectedRecommendation(recommendation)
  }

  const handleConnectWithRecommender = (recommenderId: string) => {
    console.log('Connecting with recommender:', recommenderId)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ))
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const time = new Date(timestamp)
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    return `${Math.floor(diffInDays / 7)}w ago`
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 bg-green-100'
    if (confidence >= 80) return 'text-blue-600 bg-blue-100'
    if (confidence >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-gray-600 bg-gray-100'
  }

  const filteredRecommendations = mockRecommendations.sort((a, b) => {
    switch (filterBy) {
      case 'confidence':
        return b.confidence - a.confidence
      case 'price':
        return a.gift.price - b.gift.price
      case 'popularity':
        return b.popularity.recentPurchases - a.popularity.recentPurchases
      default:
        return 0
    }
  })

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Network Recommendations</h2>
          <p className="text-muted-foreground">
            Discover gifts recommended by people in your network
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Social Insights */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockInsights.map((insight) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{insight.title}</CardTitle>
                <div className={insight.color}>
                  {insight.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{insight.data.value}</div>
                <p className="text-xs text-muted-foreground">
                  {insight.data.change}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {insight.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filter Controls */}
      <div className="flex items-center justify-between">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All Recommendations</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="high-confidence">High Confidence</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="text-sm border rounded px-2 py-1"
          >
            <option value="confidence">Confidence</option>
            <option value="price">Price</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredRecommendations.map((recommendation) => (
          <motion.div
            key={recommendation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="overflow-hidden h-full">
              {/* Gift Image */}
              <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Gift className="h-16 w-16 text-purple-400" />
                </div>
                {recommendation.popularity.trending && (
                  <Badge className="absolute top-2 left-2 gap-1">
                    <TrendingUp className="h-3 w-3" />
                    Trending
                  </Badge>
                )}
                <Badge 
                  className={`absolute top-2 right-2 ${getConfidenceColor(recommendation.confidence)}`}
                  variant="secondary"
                >
                  {recommendation.confidence}% match
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <div className="space-y-2">
                  <CardTitle className="text-lg leading-tight">
                    {recommendation.gift.name}
                  </CardTitle>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">${recommendation.gift.price}</span>
                    <div className="flex items-center gap-1">
                      {renderStars(recommendation.gift.rating)}
                      <span className="text-xs text-muted-foreground ml-1">
                        ({recommendation.gift.reviews})
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Recipient Info */}
                <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">For {recommendation.recipient.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {recommendation.recipient.relationship}
                    </div>
                  </div>
                </div>

                {/* Recommender */}
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={recommendation.recommendedBy.avatar} />
                    <AvatarFallback>
                      {recommendation.recommendedBy.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Recommended by {recommendation.recommendedBy.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {recommendation.recommendedBy.relationship} • {recommendation.recommendedBy.mutualConnections} mutual connections
                    </div>
                  </div>
                </div>

                {/* Reason */}
                <div className="text-sm text-muted-foreground leading-relaxed">
                  {recommendation.reason}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {recommendation.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Popularity Stats */}
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-green-600">
                      {recommendation.popularity.recentPurchases}
                    </div>
                    <div className="text-xs text-muted-foreground">Recent purchases</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-blue-600">
                      {recommendation.popularity.successRate}%
                    </div>
                    <div className="text-xs text-muted-foreground">Success rate</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button 
                    className="flex-1" 
                    onClick={() => handleViewGift(recommendation)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Gift
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => handleSaveRecommendation(recommendation.id)}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => handleConnectWithRecommender(recommendation.recommendedBy.name)}
                  >
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Gift Detail Modal */}
      <AnimatePresence>
        {selectedRecommendation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedRecommendation(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-background rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{selectedRecommendation.gift.name}</h3>
                    <p className="text-muted-foreground">{selectedRecommendation.gift.category}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedRecommendation(null)}>
                    ×
                  </Button>
                </div>

                {/* Gift Details */}
                <div className="space-y-4">
                  <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                    <Gift className="h-24 w-24 text-purple-400" />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold">${selectedRecommendation.gift.price}</span>
                    <div className="flex items-center gap-2">
                      {renderStars(selectedRecommendation.gift.rating)}
                      <span className="text-sm text-muted-foreground">
                        ({selectedRecommendation.gift.reviews} reviews)
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground">{selectedRecommendation.gift.description}</p>

                  {/* Recommendation Details */}
                  <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold">Why this recommendation?</h4>
                    <p className="text-sm">{selectedRecommendation.reason}</p>
                    
                    <div className="flex items-center gap-3 pt-2">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={selectedRecommendation.recommendedBy.avatar} />
                        <AvatarFallback>
                          {selectedRecommendation.recommendedBy.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{selectedRecommendation.recommendedBy.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {selectedRecommendation.recommendedBy.relationship}
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="ml-auto gap-1">
                        <UserPlus className="h-3 w-3" />
                        Connect
                      </Button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button className="flex-1">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Heart className="h-4 w-4 mr-2" />
                      Save for Later
                    </Button>
                    <Button variant="outline">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}