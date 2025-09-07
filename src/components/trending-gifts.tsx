'use client'

import React, { useState, useEffect } from 'react'
import { TrendingUp, Star, Heart, ShoppingCart, Eye, Clock, Flame, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TrendingGift {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  imageUrl: string
  rating: number
  reviewCount: number
  trendingScore: number // 1-100
  trendingReason: string
  tags: string[]
  isHot: boolean
  isNew: boolean
  discount?: number
  views24h: number
  purchases24h: number
  wishlistAdds24h: number
}

interface TrendingGiftsProps {
  onGiftSelect?: (gift: TrendingGift) => void
  maxItems?: number
  showFilters?: boolean
  className?: string
}

const TRENDING_GIFTS: TrendingGift[] = [
  {
    id: 'trending_1',
    name: 'AirPods Pro (3rd Gen)',
    description: 'Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio',
    price: 249,
    originalPrice: 279,
    category: 'Electronics',
    imageUrl: '/images/airpods-pro.jpg',
    rating: 4.8,
    reviewCount: 12847,
    trendingScore: 98,
    trendingReason: 'Massive holiday demand surge',
    tags: ['apple', 'wireless', 'noise-canceling', 'premium'],
    isHot: true,
    isNew: false,
    discount: 11,
    views24h: 15420,
    purchases24h: 342,
    wishlistAdds24h: 1205
  },
  {
    id: 'trending_2',
    name: 'Stanley Adventure Quencher',
    description: '40oz Stainless Steel Tumbler with Handle and Straw Lid',
    price: 45,
    category: 'Lifestyle',
    imageUrl: '/images/stanley-tumbler.jpg',
    rating: 4.6,
    reviewCount: 8934,
    trendingScore: 94,
    trendingReason: 'Viral social media trend',
    tags: ['hydration', 'durable', 'trendy', 'eco-friendly'],
    isHot: true,
    isNew: false,
    views24h: 22100,
    purchases24h: 567,
    wishlistAdds24h: 2340
  },
  {
    id: 'trending_3',
    name: 'Kindle Scribe (16 GB)',
    description: 'The first Kindle for reading and writing, with a 10.2" 300 ppi Paperwhite display',
    price: 339,
    originalPrice: 369,
    category: 'Books & Reading',
    imageUrl: '/images/kindle-scribe.jpg',
    rating: 4.4,
    reviewCount: 3421,
    trendingScore: 89,
    trendingReason: 'Perfect for book lovers',
    tags: ['reading', 'writing', 'e-ink', 'amazon'],
    isHot: false,
    isNew: true,
    discount: 8,
    views24h: 8750,
    purchases24h: 156,
    wishlistAdds24h: 890
  },
  {
    id: 'trending_4',
    name: 'Lego Architecture Statue of Liberty',
    description: 'Build and display this iconic New York landmark with 1685 pieces',
    price: 119,
    category: 'Toys & Games',
    imageUrl: '/images/lego-liberty.jpg',
    rating: 4.9,
    reviewCount: 2156,
    trendingScore: 86,
    trendingReason: 'Holiday building project favorite',
    tags: ['lego', 'architecture', 'building', 'collectible'],
    isHot: false,
    isNew: false,
    views24h: 5430,
    purchases24h: 89,
    wishlistAdds24h: 445
  },
  {
    id: 'trending_5',
    name: 'Ninja Creami Ice Cream Maker',
    description: 'Turn almost anything into ice cream, sorbet, milkshakes, and more',
    price: 179,
    originalPrice: 199,
    category: 'Kitchen & Dining',
    imageUrl: '/images/ninja-creami.jpg',
    rating: 4.7,
    reviewCount: 5678,
    trendingScore: 83,
    trendingReason: 'Viral recipe creations',
    tags: ['kitchen', 'ice-cream', 'ninja', 'creative'],
    isHot: false,
    isNew: false,
    discount: 10,
    views24h: 9200,
    purchases24h: 203,
    wishlistAdds24h: 756
  },
  {
    id: 'trending_6',
    name: 'Oura Ring Gen3',
    description: 'Advanced health and fitness tracker ring with sleep, activity, and recovery insights',
    price: 299,
    category: 'Health & Fitness',
    imageUrl: '/images/oura-ring.jpg',
    rating: 4.3,
    reviewCount: 4321,
    trendingScore: 81,
    trendingReason: 'New Year fitness resolutions',
    tags: ['fitness', 'health', 'wearable', 'sleep'],
    isHot: false,
    isNew: true,
    views24h: 6890,
    purchases24h: 134,
    wishlistAdds24h: 623
  },
  {
    id: 'trending_7',
    name: 'Anthropologie Monogram Mug',
    description: 'Personalized ceramic mug with gold rim and elegant monogram design',
    price: 24,
    category: 'Home & Garden',
    imageUrl: '/images/monogram-mug.jpg',
    rating: 4.5,
    reviewCount: 1876,
    trendingScore: 78,
    trendingReason: 'Perfect personalized gift',
    tags: ['personalized', 'ceramic', 'monogram', 'cozy'],
    isHot: false,
    isNew: false,
    views24h: 3450,
    purchases24h: 167,
    wishlistAdds24h: 289
  },
  {
    id: 'trending_8',
    name: 'Dyson Airwrap Multi-Styler',
    description: 'Complete hair styling tool that curls, waves, smooths, and dries with no extreme heat',
    price: 599,
    category: 'Beauty & Personal Care',
    imageUrl: '/images/dyson-airwrap.jpg',
    rating: 4.6,
    reviewCount: 7234,
    trendingScore: 92,
    trendingReason: 'Ultimate luxury beauty gift',
    tags: ['dyson', 'hair-styling', 'luxury', 'beauty'],
    isHot: true,
    isNew: false,
    views24h: 18900,
    purchases24h: 89,
    wishlistAdds24h: 1456
  }
]

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Trending', icon: TrendingUp },
  { id: 'hot', label: 'Hot Right Now', icon: Flame },
  { id: 'new', label: 'New & Trending', icon: Award },
  { id: 'discounted', label: 'On Sale', icon: Star }
]

export default function TrendingGifts({ 
  onGiftSelect, 
  maxItems = 8, 
  showFilters = true, 
  className = '' 
}: TrendingGiftsProps) {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [displayedGifts, setDisplayedGifts] = useState<TrendingGift[]>([])
  const [likedGifts, setLikedGifts] = useState<Set<string>>(new Set())

  useEffect(() => {
    let filtered = [...TRENDING_GIFTS]

    switch (selectedFilter) {
      case 'hot':
        filtered = filtered.filter(gift => gift.isHot)
        break
      case 'new':
        filtered = filtered.filter(gift => gift.isNew)
        break
      case 'discounted':
        filtered = filtered.filter(gift => gift.discount && gift.discount > 0)
        break
      default:
        break
    }

    // Sort by trending score
    filtered.sort((a, b) => b.trendingScore - a.trendingScore)
    
    // Limit items
    setDisplayedGifts(filtered.slice(0, maxItems))
  }, [selectedFilter, maxItems])

  const toggleLike = (giftId: string) => {
    setLikedGifts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(giftId)) {
        newSet.delete(giftId)
      } else {
        newSet.add(giftId)
      }
      return newSet
    })
  }

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`
    }
    return num.toString()
  }

  const getTrendingIcon = (score: number) => {
    if (score >= 90) return <Flame className="h-4 w-4 text-red-500" />
    if (score >= 80) return <TrendingUp className="h-4 w-4 text-orange-500" />
    return <Eye className="h-4 w-4 text-blue-500" />
  }

  return (
    <motion.div 
      className={cn('space-y-6', className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Trending Gifts</h2>
            <p className="text-gray-600 text-sm">What everyone's talking about right now</p>
          </div>
        </div>
        <Badge className="bg-gradient-to-r from-orange-400 to-red-400 text-white px-3 py-1">
          <Clock className="h-3 w-3 mr-1" />
          Updated hourly
        </Badge>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((filter) => {
            const Icon = filter.icon
            return (
              <Button
                key={filter.id}
                variant={selectedFilter === filter.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter(filter.id)}
                className={cn(
                  'rounded-full transition-all duration-300',
                  selectedFilter === filter.id
                    ? 'bg-gradient-to-r from-orange-400 to-red-400 text-white shadow-lg'
                    : 'hover:bg-orange-50 hover:border-orange-300'
                )}
              >
                <Icon className="h-3 w-3 mr-1" />
                {filter.label}
              </Button>
            )
          })}
        </div>
      )}

      {/* Trending Gifts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {displayedGifts.map((gift, index) => (
            <motion.div
              key={gift.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <Card className="group relative overflow-hidden bg-white border-2 border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 rounded-2xl">
                {/* Badges */}
                <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
                  {gift.isHot && (
                    <Badge className="bg-red-500 text-white px-2 py-1 text-xs">
                      <Flame className="h-2 w-2 mr-1" />
                      HOT
                    </Badge>
                  )}
                  {gift.isNew && (
                    <Badge className="bg-green-500 text-white px-2 py-1 text-xs">
                      NEW
                    </Badge>
                  )}
                  {gift.discount && (
                    <Badge className="bg-orange-500 text-white px-2 py-1 text-xs">
                      -{gift.discount}%
                    </Badge>
                  )}
                </div>

                {/* Like Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300"
                  onClick={() => toggleLike(gift.id)}
                >
                  <Heart 
                    className={cn(
                      'h-4 w-4 transition-colors',
                      likedGifts.has(gift.id) 
                        ? 'fill-red-500 text-red-500' 
                        : 'text-gray-400 hover:text-red-400'
                    )} 
                  />
                </Button>

                {/* Image Placeholder */}
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-2">
                        <ShoppingCart className="h-8 w-8 text-white" />
                      </div>
                      <p className="text-xs text-gray-500 font-medium">{gift.category}</p>
                    </div>
                  </div>
                  
                  {/* Trending Overlay */}
                  <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                    {getTrendingIcon(gift.trendingScore)}
                    <span className="text-xs font-semibold text-gray-700">{gift.trendingScore}</span>
                  </div>
                </div>

                <CardContent className="p-4">
                  {/* Title and Description */}
                  <div className="mb-3">
                    <h3 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-1 group-hover:text-orange-600 transition-colors">
                      {gift.name}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-2">{gift.description}</p>
                    <p className="text-xs text-orange-600 font-medium">{gift.trendingReason}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'h-3 w-3',
                            i < Math.floor(gift.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-600">
                      {gift.rating} ({formatNumber(gift.reviewCount)})
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-1 mb-3 text-xs text-gray-500">
                    <div className="text-center">
                      <Eye className="h-3 w-3 mx-auto mb-1" />
                      <span>{formatNumber(gift.views24h)}</span>
                    </div>
                    <div className="text-center">
                      <ShoppingCart className="h-3 w-3 mx-auto mb-1" />
                      <span>{formatNumber(gift.purchases24h)}</span>
                    </div>
                    <div className="text-center">
                      <Heart className="h-3 w-3 mx-auto mb-1" />
                      <span>{formatNumber(gift.wishlistAdds24h)}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg text-gray-800">${gift.price}</span>
                      {gift.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${gift.originalPrice}
                        </span>
                      )}
                    </div>
                    <Badge variant="outline" className="text-xs">{gift.category}</Badge>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {gift.tags.slice(0, 2).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs px-2 py-0">
                        {tag}
                      </Badge>
                    ))}
                    {gift.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs px-2 py-0">
                        +{gift.tags.length - 2}
                      </Badge>
                    )}
                  </div>

                  {/* Action Button */}
                  <Button
                    onClick={() => onGiftSelect?.(gift)}
                    className="w-full bg-gradient-to-r from-orange-400 to-red-400 hover:from-orange-500 hover:to-red-500 text-white rounded-xl transition-all duration-300 group-hover:shadow-lg"
                    size="sm"
                  >
                    <ShoppingCart className="h-3 w-3 mr-1" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Load More */}
      {displayedGifts.length === 0 && (
        <div className="text-center py-12">
          <div className="p-4 bg-gray-50 rounded-2xl inline-block">
            <TrendingUp className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600 font-medium">No trending gifts found</p>
            <p className="text-gray-500 text-sm">Try a different filter</p>
          </div>
        </div>
      )}
    </motion.div>
  )
}