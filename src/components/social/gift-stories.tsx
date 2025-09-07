"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark,
  Plus,
  Camera,
  Video,
  Smile,
  Gift,
  Star,
  Eye,
  ThumbsUp,
  Send,
  MoreHorizontal,
  Play,
  Pause
} from 'lucide-react'

interface GiftStory {
  id: string
  author: {
    name: string
    avatar: string
    verified: boolean
  }
  recipient: {
    name: string
    relationship: string
  }
  gift: {
    name: string
    category: string
    price: number
  }
  content: {
    text: string
    media: {
      type: 'image' | 'video'
      url: string
      thumbnail?: string
    }[]
  }
  reactions: {
    likes: number
    hearts: number
    comments: number
    shares: number
  }
  timestamp: string
  tags: string[]
  occasion: string
  rating: number
  isBookmarked: boolean
  hasLiked: boolean
  hasHearted: boolean
}

interface Comment {
  id: string
  author: {
    name: string
    avatar: string
  }
  content: string
  timestamp: string
  likes: number
  hasLiked: boolean
}

interface GiftStoriesProps {
  className?: string
}

const mockStories: GiftStory[] = [
  {
    id: '1',
    author: {
      name: 'Emma Johnson',
      avatar: '/avatars/emma.jpg',
      verified: true
    },
    recipient: {
      name: 'Mom',
      relationship: 'Mother'
    },
    gift: {
      name: 'Handmade Ceramic Vase',
      category: 'Home & Garden',
      price: 85
    },
    content: {
      text: 'Found this beautiful handmade vase at a local artisan market. Mom has been talking about wanting something unique for her garden flowers, and when I saw this, I knew it was perfect! The look on her face when she opened it was priceless. She immediately went to pick fresh flowers from her garden to display in it. Sometimes the best gifts are the ones that show you really listen. 💕',
      media: [
        { type: 'image', url: '/stories/vase-1.jpg' },
        { type: 'image', url: '/stories/vase-2.jpg' },
        { type: 'video', url: '/stories/reaction.mp4', thumbnail: '/stories/reaction-thumb.jpg' }
      ]
    },
    reactions: {
      likes: 124,
      hearts: 89,
      comments: 23,
      shares: 12
    },
    timestamp: '2024-01-16T14:30:00Z',
    tags: ['handmade', 'artisan', 'thoughtful', 'flowers'],
    occasion: 'Just Because',
    rating: 5,
    isBookmarked: false,
    hasLiked: true,
    hasHearted: false
  },
  {
    id: '2',
    author: {
      name: 'Michael Chen',
      avatar: '/avatars/michael.jpg',
      verified: false
    },
    recipient: {
      name: 'Sarah',
      relationship: 'Girlfriend'
    },
    gift: {
      name: 'Custom Star Map',
      category: 'Personalized',
      price: 45
    },
    content: {
      text: 'Created a custom star map showing exactly how the stars looked on the night we first met. Sarah is obsessed with astronomy, so this felt like the perfect way to commemorate our relationship. She cried happy tears when she realized what it was! Now it\'s hanging in our bedroom as a daily reminder of that magical night. 🌟',
      media: [
        { type: 'image', url: '/stories/starmap-1.jpg' },
        { type: 'image', url: '/stories/starmap-2.jpg' }
      ]
    },
    reactions: {
      likes: 89,
      hearts: 156,
      comments: 31,
      shares: 8
    },
    timestamp: '2024-01-15T19:45:00Z',
    tags: ['romantic', 'personalized', 'astronomy', 'anniversary'],
    occasion: 'Anniversary',
    rating: 5,
    isBookmarked: true,
    hasLiked: false,
    hasHearted: true
  }
]

const mockComments: { [key: string]: Comment[] } = {
  '1': [
    {
      id: '1',
      author: { name: 'Lisa Wang', avatar: '/avatars/lisa.jpg' },
      content: 'This is so sweet! Your mom raised you right 💕',
      timestamp: '2024-01-16T15:00:00Z',
      likes: 12,
      hasLiked: false
    },
    {
      id: '2',
      author: { name: 'David Brown', avatar: '/avatars/david.jpg' },
      content: 'Love seeing gifts that come from really listening to someone. Beautiful vase!',
      timestamp: '2024-01-16T16:30:00Z',
      likes: 8,
      hasLiked: true
    }
  ]
}

export function GiftStories({ className }: GiftStoriesProps) {
  const [activeTab, setActiveTab] = useState('feed')
  const [selectedStory, setSelectedStory] = useState<GiftStory | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newStoryText, setNewStoryText] = useState('')
  const [commentText, setCommentText] = useState('')
  const [playingVideo, setPlayingVideo] = useState<string | null>(null)

  const handleReaction = (storyId: string, type: 'like' | 'heart' | 'bookmark') => {
    console.log('Reacting to story:', storyId, type)
  }

  const handleComment = (storyId: string) => {
    console.log('Commenting on story:', storyId, commentText)
    setCommentText('')
  }

  const handleShare = (storyId: string) => {
    console.log('Sharing story:', storyId)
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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gift Stories</h2>
          <p className="text-muted-foreground">
            Share your gifting experiences and discover inspiration from others
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Share Story
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stories Shared</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +3 this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reactions</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              +18% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Story Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,432</div>
            <p className="text-xs text-muted-foreground">
              +25% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bookmarked</CardTitle>
            <Bookmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-muted-foreground">
              Stories you saved
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="feed">Story Feed</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
          <TabsTrigger value="bookmarked">Bookmarked</TabsTrigger>
          <TabsTrigger value="my-stories">My Stories</TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="space-y-6">
          {mockStories.map((story) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <Card className="overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={story.author.avatar} />
                        <AvatarFallback>{story.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{story.author.name}</span>
                          {story.author.verified && (
                            <Badge variant="secondary" className="h-4 px-1 text-xs">
                              ✓
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Gift for {story.recipient.name} • {formatTimeAgo(story.timestamp)}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Gift Info */}
                  <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                    <Gift className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{story.gift.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {story.gift.category} • ${story.gift.price}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {renderStars(story.rating)}
                    </div>
                  </div>

                  {/* Story Content */}
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed">{story.content.text}</p>
                    
                    {/* Media */}
                    {story.content.media.length > 0 && (
                      <div className="grid gap-2 grid-cols-2">
                        {story.content.media.map((media, index) => (
                          <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                            {media.type === 'image' ? (
                              <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                                <Camera className="h-8 w-8 text-purple-400" />
                              </div>
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center relative">
                                <Video className="h-8 w-8 text-blue-400" />
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="absolute inset-0 w-full h-full"
                                  onClick={() => setPlayingVideo(playingVideo === media.url ? null : media.url)}
                                >
                                  {playingVideo === media.url ? (
                                    <Pause className="h-6 w-6" />
                                  ) : (
                                    <Play className="h-6 w-6" />
                                  )}
                                </Button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {story.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                    <Badge variant="secondary" className="text-xs">
                      {story.occasion}
                    </Badge>
                  </div>

                  {/* Reactions */}
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center gap-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`gap-1 ${story.hasLiked ? 'text-blue-600' : ''}`}
                        onClick={() => handleReaction(story.id, 'like')}
                      >
                        <ThumbsUp className={`h-4 w-4 ${story.hasLiked ? 'fill-current' : ''}`} />
                        {story.reactions.likes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`gap-1 ${story.hasHearted ? 'text-red-600' : ''}`}
                        onClick={() => handleReaction(story.id, 'heart')}
                      >
                        <Heart className={`h-4 w-4 ${story.hasHearted ? 'fill-current' : ''}`} />
                        {story.reactions.hearts}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1"
                        onClick={() => setSelectedStory(story)}
                      >
                        <MessageCircle className="h-4 w-4" />
                        {story.reactions.comments}
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleShare(story.id)}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className={story.isBookmarked ? 'text-yellow-600' : ''}
                        onClick={() => handleReaction(story.id, 'bookmark')}
                      >
                        <Bookmark className={`h-4 w-4 ${story.isBookmarked ? 'fill-current' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="trending" className="space-y-4">
          <div className="text-center py-12">
            <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Trending Stories</h3>
            <p className="text-muted-foreground">
              Discover the most popular gift stories from the community
            </p>
          </div>
        </TabsContent>

        <TabsContent value="bookmarked" className="space-y-4">
          <div className="text-center py-12">
            <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Bookmarked Stories</h3>
            <p className="text-muted-foreground">
              Stories you've saved for later inspiration
            </p>
          </div>
        </TabsContent>

        <TabsContent value="my-stories" className="space-y-4">
          <div className="text-center py-12">
            <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Share Your First Story</h3>
            <p className="text-muted-foreground mb-4">
              Tell the community about a memorable gift you've given or received
            </p>
            <Button onClick={() => setShowCreateForm(true)}>
              Create Your First Story
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Comments Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedStory(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-background rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Comments</h3>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedStory(null)}>
                    ×
                  </Button>
                </div>

                {/* Comments List */}
                <div className="space-y-4">
                  {mockComments[selectedStory.id]?.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={comment.author.avatar} />
                        <AvatarFallback>{comment.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{comment.author.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatTimeAgo(comment.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm">{comment.content}</p>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                            <ThumbsUp className="h-3 w-3 mr-1" />
                            {comment.likes}
                          </Button>
                          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Comment */}
                <div className="flex gap-2 pt-4 border-t">
                  <Input
                    placeholder="Add a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                  />
                  <Button
                    size="sm"
                    onClick={() => handleComment(selectedStory.id)}
                    disabled={!commentText.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}