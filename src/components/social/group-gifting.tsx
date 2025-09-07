"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { 
  Users, 
  Gift, 
  Plus, 
  Share2, 
  Heart, 
  MessageCircle, 
  Calendar,
  DollarSign,
  Target,
  Clock,
  CheckCircle,
  UserPlus,
  Send,
  Star,
  Trophy
} from 'lucide-react'

interface GroupGift {
  id: string
  title: string
  description: string
  targetAmount: number
  currentAmount: number
  contributors: Contributor[]
  recipient: {
    name: string
    avatar: string
    relationship: string
  }
  deadline: string
  status: 'active' | 'completed' | 'expired'
  createdBy: string
  category: string
  image: string
}

interface Contributor {
  id: string
  name: string
  avatar: string
  amount: number
  message?: string
  timestamp: string
}

interface GroupGiftingProps {
  className?: string
}

const mockGroupGifts: GroupGift[] = [
  {
    id: '1',
    title: 'Sarah\'s Birthday Surprise',
    description: 'Let\'s get Sarah the designer handbag she\'s been wanting for her 25th birthday!',
    targetAmount: 500,
    currentAmount: 320,
    contributors: [
      { id: '1', name: 'Mike Johnson', avatar: '/avatars/mike.jpg', amount: 100, message: 'Happy birthday Sarah! 🎉', timestamp: '2024-01-15T10:30:00Z' },
      { id: '2', name: 'Emma Davis', avatar: '/avatars/emma.jpg', amount: 75, message: 'You deserve this!', timestamp: '2024-01-15T14:20:00Z' },
      { id: '3', name: 'Alex Chen', avatar: '/avatars/alex.jpg', amount: 50, timestamp: '2024-01-16T09:15:00Z' },
      { id: '4', name: 'Lisa Wang', avatar: '/avatars/lisa.jpg', amount: 95, message: 'Can\'t wait to see your reaction! 💕', timestamp: '2024-01-16T16:45:00Z' }
    ],
    recipient: {
      name: 'Sarah Miller',
      avatar: '/avatars/sarah.jpg',
      relationship: 'Best Friend'
    },
    deadline: '2024-01-25T23:59:59Z',
    status: 'active',
    createdBy: 'Mike Johnson',
    category: 'Birthday',
    image: '/gifts/handbag.jpg'
  },
  {
    id: '2',
    title: 'Wedding Gift for Tom & Jenny',
    description: 'Contributing to Tom and Jenny\'s dream honeymoon in Italy',
    targetAmount: 2000,
    currentAmount: 2000,
    contributors: [
      { id: '5', name: 'David Brown', avatar: '/avatars/david.jpg', amount: 200, timestamp: '2024-01-10T12:00:00Z' },
      { id: '6', name: 'Sophie Wilson', avatar: '/avatars/sophie.jpg', amount: 150, timestamp: '2024-01-11T15:30:00Z' },
      { id: '7', name: 'Ryan Taylor', avatar: '/avatars/ryan.jpg', amount: 300, timestamp: '2024-01-12T18:20:00Z' }
    ],
    recipient: {
      name: 'Tom & Jenny',
      avatar: '/avatars/couple.jpg',
      relationship: 'Friends'
    },
    deadline: '2024-01-20T23:59:59Z',
    status: 'completed',
    createdBy: 'David Brown',
    category: 'Wedding',
    image: '/gifts/honeymoon.jpg'
  }
]

export function GroupGifting({ className }: GroupGiftingProps) {
  const [activeTab, setActiveTab] = useState('active')
  const [selectedGift, setSelectedGift] = useState<GroupGift | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [contributionAmount, setContributionAmount] = useState('')
  const [contributionMessage, setContributionMessage] = useState('')
  const [inviteEmail, setInviteEmail] = useState('')

  const handleContribute = (giftId: string) => {
    // Handle contribution logic
    console.log('Contributing to gift:', giftId, contributionAmount, contributionMessage)
    setContributionAmount('')
    setContributionMessage('')
  }

  const handleInvite = (giftId: string) => {
    // Handle invite logic
    console.log('Inviting to gift:', giftId, inviteEmail)
    setInviteEmail('')
  }

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  const getDaysRemaining = (deadline: string) => {
    const now = new Date()
    const end = new Date(deadline)
    const diffTime = end.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(diffDays, 0)
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Group Gifting</h2>
          <p className="text-muted-foreground">
            Pool resources with friends and family for meaningful gifts
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Group Gift
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              +1 from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contributed</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,240</div>
            <p className="text-xs text-muted-foreground">
              +20% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Friends Involved</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
            <p className="text-xs text-muted-foreground">
              +5 new contributors
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">
              Goals reached on time
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active Campaigns</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="created">Created by Me</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {mockGroupGifts
              .filter(gift => gift.status === 'active')
              .map((gift) => (
                <motion.div
                  key={gift.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Gift className="h-16 w-16 text-purple-400" />
                      </div>
                      <Badge className="absolute top-2 right-2" variant="secondary">
                        {gift.category}
                      </Badge>
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-lg">{gift.title}</CardTitle>
                          <CardDescription className="text-sm">
                            For {gift.recipient.name} • {gift.recipient.relationship}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {getDaysRemaining(gift.deadline)}d left
                          </span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{gift.description}</p>
                      
                      {/* Progress */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">
                            ${gift.currentAmount} raised
                          </span>
                          <span className="text-muted-foreground">
                            ${gift.targetAmount} goal
                          </span>
                        </div>
                        <Progress value={getProgressPercentage(gift.currentAmount, gift.targetAmount)} />
                        <div className="text-xs text-muted-foreground">
                          {getProgressPercentage(gift.currentAmount, gift.targetAmount).toFixed(0)}% complete
                        </div>
                      </div>

                      {/* Contributors */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {gift.contributors.length} contributors
                          </span>
                          <Button variant="ghost" size="sm" className="gap-1">
                            <UserPlus className="h-3 w-3" />
                            Invite
                          </Button>
                        </div>
                        <div className="flex -space-x-2">
                          {gift.contributors.slice(0, 5).map((contributor) => (
                            <Avatar key={contributor.id} className="h-8 w-8 border-2 border-background">
                              <AvatarImage src={contributor.avatar} />
                              <AvatarFallback>{contributor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                          ))}
                          {gift.contributors.length > 5 && (
                            <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                              +{gift.contributors.length - 5}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button className="flex-1" onClick={() => setSelectedGift(gift)}>
                          <DollarSign className="h-4 w-4 mr-2" />
                          Contribute
                        </Button>
                        <Button variant="outline" size="icon">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            }
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            {mockGroupGifts
              .filter(gift => gift.status === 'completed')
              .map((gift) => (
                <motion.div
                  key={gift.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-100 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <CheckCircle className="h-16 w-16 text-green-500" />
                      </div>
                      <Badge className="absolute top-2 right-2" variant="default">
                        Completed
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {gift.title}
                        <Trophy className="h-4 w-4 text-yellow-500" />
                      </CardTitle>
                      <CardDescription>
                        Successfully funded • {gift.contributors.length} contributors
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-green-600">
                            ${gift.currentAmount} raised
                          </span>
                          <span className="text-muted-foreground">
                            ${gift.targetAmount} goal
                          </span>
                        </div>
                        <Progress value={100} className="bg-green-100" />
                        <div className="text-xs text-green-600 font-medium">
                          Goal achieved! 🎉
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            }
          </div>
        </TabsContent>

        <TabsContent value="created" className="space-y-4">
          <div className="text-center py-12">
            <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No campaigns created yet</h3>
            <p className="text-muted-foreground mb-4">
              Start your first group gifting campaign and bring friends together
            </p>
            <Button onClick={() => setShowCreateForm(true)}>
              Create Your First Campaign
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Contribution Modal */}
      <AnimatePresence>
        {selectedGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedGift(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-background rounded-lg p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold">{selectedGift.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Contributing to {selectedGift.recipient.name}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Contribution Amount</label>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={contributionAmount}
                      onChange={(e) => setContributionAmount(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Message (Optional)</label>
                    <Textarea
                      placeholder="Add a personal message..."
                      value={contributionMessage}
                      onChange={(e) => setContributionMessage(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setSelectedGift(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      handleContribute(selectedGift.id)
                      setSelectedGift(null)
                    }}
                  >
                    Contribute ${contributionAmount}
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