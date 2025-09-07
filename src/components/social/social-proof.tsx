"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { 
  Star, 
  Users, 
  ShoppingBag, 
  Heart, 
  TrendingUp,
  Award,
  CheckCircle,
  Quote,
  ThumbsUp,
  Gift,
  Zap,
  Clock,
  MapPin,
  Calendar
} from 'lucide-react'

interface Testimonial {
  id: string
  author: {
    name: string
    avatar: string
    location: string
    verified: boolean
  }
  content: string
  rating: number
  gift: {
    name: string
    category: string
    occasion: string
  }
  timestamp: string
  helpful: number
  featured: boolean
}

interface SocialMetric {
  id: string
  label: string
  value: string
  change: string
  icon: React.ReactNode
  color: string
}

interface RecentActivity {
  id: string
  user: string
  action: string
  gift: string
  location: string
  timestamp: string
  avatar: string
}

interface SocialProofProps {
  className?: string
}

const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    author: {
      name: 'Sarah Johnson',
      avatar: '/avatars/sarah.jpg',
      location: 'New York, NY',
      verified: true
    },
    content: 'GIFLI\'s AI recommendations are incredible! It suggested the perfect anniversary gift for my husband - a custom whiskey decanter set that I never would have thought of. He absolutely loved it, and it felt so personal and thoughtful.',
    rating: 5,
    gift: {
      name: 'Custom Whiskey Decanter Set',
      category: 'Personalized',
      occasion: 'Anniversary'
    },
    timestamp: '2024-01-15T10:30:00Z',
    helpful: 47,
    featured: true
  },
  {
    id: '2',
    author: {
      name: 'Michael Chen',
      avatar: '/avatars/michael.jpg',
      location: 'San Francisco, CA',
      verified: true
    },
    content: 'The group gifting feature made organizing my mom\'s 60th birthday so much easier. We raised $800 from family members across the country and got her the dream vacation she\'s always wanted. The coordination was seamless!',
    rating: 5,
    gift: {
      name: 'European River Cruise',
      category: 'Experiences',
      occasion: 'Birthday'
    },
    timestamp: '2024-01-14T16:45:00Z',
    helpful: 32,
    featured: true
  },
  {
    id: '3',
    author: {
      name: 'Emma Rodriguez',
      avatar: '/avatars/emma.jpg',
      location: 'Austin, TX',
      verified: false
    },
    content: 'I was stuck on what to get my teenage niece, but GIFLI\'s social intelligence feature showed me what\'s trending with her age group. The sustainable jewelry set was a hit - she\'s been wearing it every day!',
    rating: 4,
    gift: {
      name: 'Sustainable Jewelry Set',
      category: 'Jewelry',
      occasion: 'Just Because'
    },
    timestamp: '2024-01-13T14:20:00Z',
    helpful: 28,
    featured: false
  }
]

const mockMetrics: SocialMetric[] = [
  {
    id: '1',
    label: 'Happy Customers',
    value: '50K+',
    change: '+12% this month',
    icon: <Users className="h-5 w-5" />,
    color: 'text-blue-600'
  },
  {
    id: '2',
    label: 'Gifts Delivered',
    value: '125K+',
    change: '+18% this month',
    icon: <Gift className="h-5 w-5" />,
    color: 'text-green-600'
  },
  {
    id: '3',
    label: 'Average Rating',
    value: '4.9/5',
    change: '+0.1 this month',
    icon: <Star className="h-5 w-5" />,
    color: 'text-yellow-600'
  },
  {
    id: '4',
    label: 'Success Rate',
    value: '96%',
    change: '+2% this month',
    icon: <Award className="h-5 w-5" />,
    color: 'text-purple-600'
  }
]

const mockRecentActivity: RecentActivity[] = [
  {
    id: '1',
    user: 'Alex M.',
    action: 'just purchased',
    gift: 'Artisan Coffee Subscription',
    location: 'Seattle, WA',
    timestamp: '2 minutes ago',
    avatar: '/avatars/alex.jpg'
  },
  {
    id: '2',
    user: 'Jessica L.',
    action: 'loved their',
    gift: 'Custom Photo Album',
    location: 'Miami, FL',
    timestamp: '5 minutes ago',
    avatar: '/avatars/jessica.jpg'
  },
  {
    id: '3',
    user: 'David K.',
    action: 'completed group gift for',
    gift: 'Smart Home Starter Kit',
    location: 'Chicago, IL',
    timestamp: '8 minutes ago',
    avatar: '/avatars/david.jpg'
  },
  {
    id: '4',
    user: 'Maria S.',
    action: 'shared story about',
    gift: 'Handmade Pottery Set',
    location: 'Portland, OR',
    timestamp: '12 minutes ago',
    avatar: '/avatars/maria.jpg'
  }
]

export function SocialProof({ className }: SocialProofProps) {
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0)
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0)

  // Rotate through recent activities
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActivityIndex((prev) => (prev + 1) % mockRecentActivity.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Rotate through featured testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      const featuredTestimonials = mockTestimonials.filter(t => t.featured)
      setCurrentTestimonialIndex((prev) => (prev + 1) % featuredTestimonials.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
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

  const featuredTestimonials = mockTestimonials.filter(t => t.featured)
  const currentTestimonial = featuredTestimonials[currentTestimonialIndex]

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Trust Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {mockMetrics.map((metric) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                <div className={metric.color}>
                  {metric.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground">
                  {metric.change}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Featured Testimonial */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-4 left-4">
          <Quote className="h-8 w-8 text-muted-foreground/20" />
        </div>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="gap-1">
              <Star className="h-3 w-3 fill-current" />
              Featured Review
            </Badge>
            <div className="flex items-center gap-1">
              {renderStars(currentTestimonial?.rating || 5)}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            {currentTestimonial && (
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <blockquote className="text-lg leading-relaxed italic">
                  "{currentTestimonial.content}"
                </blockquote>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={currentTestimonial.author.avatar} />
                      <AvatarFallback>
                        {currentTestimonial.author.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{currentTestimonial.author.name}</span>
                        {currentTestimonial.author.verified && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {currentTestimonial.author.location}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{currentTestimonial.gift.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {currentTestimonial.gift.occasion} • {formatTimeAgo(currentTestimonial.timestamp)}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Live Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Live Activity
          </CardTitle>
          <CardDescription>
            See what others are discovering and sharing right now
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentActivityIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={mockRecentActivity[currentActivityIndex].avatar} />
                  <AvatarFallback>
                    {mockRecentActivity[currentActivityIndex].user.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="text-sm">
                    <span className="font-medium">{mockRecentActivity[currentActivityIndex].user}</span>
                    {' '}{mockRecentActivity[currentActivityIndex].action}{' '}
                    <span className="font-medium">{mockRecentActivity[currentActivityIndex].gift}</span>
                  </div>
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    <MapPin className="h-3 w-3" />
                    {mockRecentActivity[currentActivityIndex].location}
                    <Clock className="h-3 w-3" />
                    {mockRecentActivity[currentActivityIndex].timestamp}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-green-600 font-medium">Live</span>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Activity indicators */}
            <div className="flex justify-center gap-1">
              {mockRecentActivity.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    index === currentActivityIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trust Badges */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">Satisfaction Guaranteed</h3>
            <p className="text-sm text-muted-foreground">
              96% of customers rate their experience as excellent
            </p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Award className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">Award Winning AI</h3>
            <p className="text-sm text-muted-foreground">
              Recognized for innovation in personalized recommendations
            </p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Loved by Families</h3>
            <p className="text-sm text-muted-foreground">
              Trusted by over 50,000 families worldwide
            </p>
          </CardContent>
        </Card>
      </div>

      {/* All Testimonials */}
      <Card>
        <CardHeader>
          <CardTitle>What Our Users Say</CardTitle>
          <CardDescription>
            Real experiences from real customers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {mockTestimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-b pb-6 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={testimonial.author.avatar} />
                    <AvatarFallback>
                      {testimonial.author.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{testimonial.author.name}</span>
                          {testimonial.author.verified && (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          )}
                          {testimonial.featured && (
                            <Badge variant="secondary" className="text-xs">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.author.location} • {formatTimeAgo(testimonial.timestamp)}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{testimonial.content}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Gift className="h-3 w-3" />
                        {testimonial.gift.name} • {testimonial.gift.occasion}
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1 text-xs">
                        <ThumbsUp className="h-3 w-3" />
                        Helpful ({testimonial.helpful})
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}