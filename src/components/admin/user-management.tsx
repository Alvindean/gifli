"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { 
  Users,
  UserPlus,
  UserMinus,
  Search,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Activity,
  TrendingUp,
  TrendingDown,
  Eye,
  Edit,
  Trash2,
  Ban,
  CheckCircle,
  XCircle,
  Clock,
  Gift,
  ShoppingCart,
  Star,
  MessageSquare,
  Download,
  Upload
} from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  status: 'active' | 'inactive' | 'suspended' | 'pending'
  role: 'user' | 'premium' | 'admin' | 'moderator'
  joinDate: string
  lastActive: string
  location: string
  phone?: string
  stats: {
    giftsSent: number
    giftsReceived: number
    totalSpent: number
    averageRating: number
    reviewsCount: number
    connections: number
  }
  preferences: {
    notifications: boolean
    marketing: boolean
    dataSharing: boolean
  }
}

interface UserMetrics {
  totalUsers: number
  activeUsers: number
  newUsers: number
  suspendedUsers: number
  premiumUsers: number
  retentionRate: number
  avgSessionTime: string
  bounceRate: number
  conversionRate: number
}

interface UserActivity {
  id: string
  userId: string
  userName: string
  action: string
  details: string
  timestamp: string
  type: 'login' | 'purchase' | 'gift' | 'review' | 'social' | 'system'
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    avatar: '/avatars/sarah.jpg',
    status: 'active',
    role: 'premium',
    joinDate: '2023-08-15',
    lastActive: '2 hours ago',
    location: 'New York, NY',
    phone: '+1 (555) 123-4567',
    stats: {
      giftsSent: 45,
      giftsReceived: 38,
      totalSpent: 1250.50,
      averageRating: 4.8,
      reviewsCount: 23,
      connections: 127
    },
    preferences: {
      notifications: true,
      marketing: true,
      dataSharing: false
    }
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    status: 'active',
    role: 'user',
    joinDate: '2023-11-22',
    lastActive: '1 day ago',
    location: 'San Francisco, CA',
    stats: {
      giftsSent: 12,
      giftsReceived: 15,
      totalSpent: 340.25,
      averageRating: 4.6,
      reviewsCount: 8,
      connections: 45
    },
    preferences: {
      notifications: true,
      marketing: false,
      dataSharing: true
    }
  },
  {
    id: '3',
    name: 'Emma Wilson',
    email: 'emma.wilson@email.com',
    status: 'inactive',
    role: 'user',
    joinDate: '2023-06-10',
    lastActive: '2 weeks ago',
    location: 'London, UK',
    stats: {
      giftsSent: 8,
      giftsReceived: 6,
      totalSpent: 180.75,
      averageRating: 4.2,
      reviewsCount: 4,
      connections: 23
    },
    preferences: {
      notifications: false,
      marketing: false,
      dataSharing: false
    }
  },
  {
    id: '4',
    name: 'David Rodriguez',
    email: 'david.rodriguez@email.com',
    status: 'active',
    role: 'premium',
    joinDate: '2023-03-05',
    lastActive: '30 minutes ago',
    location: 'Miami, FL',
    phone: '+1 (555) 987-6543',
    stats: {
      giftsSent: 78,
      giftsReceived: 65,
      totalSpent: 2340.80,
      averageRating: 4.9,
      reviewsCount: 42,
      connections: 203
    },
    preferences: {
      notifications: true,
      marketing: true,
      dataSharing: true
    }
  },
  {
    id: '5',
    name: 'Lisa Wang',
    email: 'lisa.wang@email.com',
    status: 'suspended',
    role: 'user',
    joinDate: '2023-09-18',
    lastActive: '1 week ago',
    location: 'Toronto, CA',
    stats: {
      giftsSent: 3,
      giftsReceived: 2,
      totalSpent: 45.00,
      averageRating: 3.8,
      reviewsCount: 2,
      connections: 8
    },
    preferences: {
      notifications: true,
      marketing: true,
      dataSharing: false
    }
  }
]

const mockMetrics: UserMetrics = {
  totalUsers: 45230,
  activeUsers: 3420,
  newUsers: 234,
  suspendedUsers: 12,
  premiumUsers: 1847,
  retentionRate: 78.5,
  avgSessionTime: '12m 34s',
  bounceRate: 23.4,
  conversionRate: 3.2
}

const mockActivity: UserActivity[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Sarah Johnson',
    action: 'Made Purchase',
    details: 'Bought "Smart Watch Pro" for $299.99',
    timestamp: '5 minutes ago',
    type: 'purchase'
  },
  {
    id: '2',
    userId: '4',
    userName: 'David Rodriguez',
    action: 'Sent Gift',
    details: 'Sent "Coffee Subscription" to Emma Wilson',
    timestamp: '12 minutes ago',
    type: 'gift'
  },
  {
    id: '3',
    userId: '2',
    userName: 'Michael Chen',
    action: 'Left Review',
    details: 'Rated "Wireless Earbuds" 5 stars',
    timestamp: '25 minutes ago',
    type: 'review'
  },
  {
    id: '4',
    userId: '1',
    userName: 'Sarah Johnson',
    action: 'User Login',
    details: 'Logged in from New York, NY',
    timestamp: '2 hours ago',
    type: 'login'
  },
  {
    id: '5',
    userId: '3',
    userName: 'Emma Wilson',
    action: 'Profile Updated',
    details: 'Updated notification preferences',
    timestamp: '3 hours ago',
    type: 'system'
  }
]

export function UserManagement() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100'
      case 'inactive':
        return 'text-yellow-600 bg-yellow-100'
      case 'suspended':
        return 'text-red-600 bg-red-100'
      case 'pending':
        return 'text-blue-600 bg-blue-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4" />
      case 'inactive':
        return <Clock className="h-4 w-4" />
      case 'suspended':
        return <XCircle className="h-4 w-4" />
      case 'pending':
        return <Clock className="h-4 w-4" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-800'
      case 'moderator':
        return 'bg-blue-100 text-blue-800'
      case 'premium':
        return 'bg-yellow-100 text-yellow-800'
      case 'user':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'login':
        return <Users className="h-4 w-4" />
      case 'purchase':
        return <ShoppingCart className="h-4 w-4" />
      case 'gift':
        return <Gift className="h-4 w-4" />
      case 'review':
        return <Star className="h-4 w-4" />
      case 'social':
        return <MessageSquare className="h-4 w-4" />
      case 'system':
        return <Activity className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'login':
        return 'text-blue-600 bg-blue-100'
      case 'purchase':
        return 'text-green-600 bg-green-100'
      case 'gift':
        return 'text-purple-600 bg-purple-100'
      case 'review':
        return 'text-yellow-600 bg-yellow-100'
      case 'social':
        return 'text-pink-600 bg-pink-100'
      case 'system':
        return 'text-gray-600 bg-gray-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || user.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Users className="h-6 w-6" />
            User Management
          </h2>
          <p className="text-muted-foreground">
            Manage users, analyze behavior, and monitor engagement
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <UserPlus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* Metrics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{mockMetrics.newUsers} new this month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.activeUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {((mockMetrics.activeUsers / mockMetrics.totalUsers) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Premium Users</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.premiumUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {((mockMetrics.premiumUsers / mockMetrics.totalUsers) * 100).toFixed(1)}% conversion rate
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retention Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockMetrics.retentionRate}%</div>
            <p className="text-xs text-muted-foreground">
              7-day user retention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>User Growth Trends</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">New Users (30 days)</span>
                    <span className="text-sm text-green-600 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      +12.5%
                    </span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">User Retention</span>
                    <span className="text-sm text-green-600 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      +3.2%
                    </span>
                  </div>
                  <Progress value={mockMetrics.retentionRate} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Premium Conversion</span>
                    <span className="text-sm text-green-600 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      +1.8%
                    </span>
                  </div>
                  <Progress value={mockMetrics.conversionRate * 10} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Engagement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Average Session Time</span>
                  <span className="text-sm">{mockMetrics.avgSessionTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Bounce Rate</span>
                  <span className="text-sm">{mockMetrics.bounceRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Pages per Session</span>
                  <span className="text-sm">4.2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Return Visitor Rate</span>
                  <span className="text-sm">68.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Mobile Usage</span>
                  <span className="text-sm">72.3%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
              <option value="pending">Pending</option>
            </select>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>

          {/* Users Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left">
                      <th className="p-4 font-medium">User</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Role</th>
                      <th className="p-4 font-medium">Joined</th>
                      <th className="p-4 font-medium">Last Active</th>
                      <th className="p-4 font-medium">Gifts</th>
                      <th className="p-4 font-medium">Spent</th>
                      <th className="p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{user.name}</div>
                              <div className="text-sm text-muted-foreground">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(user.status)}`}>
                            {getStatusIcon(user.status)}
                            {user.status}
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge className={getRoleColor(user.role)}>
                            {user.role}
                          </Badge>
                        </td>
                        <td className="p-4 text-sm">{user.joinDate}</td>
                        <td className="p-4 text-sm">{user.lastActive}</td>
                        <td className="p-4 text-sm">
                          <div className="text-center">
                            <div className="font-medium">{user.stats.giftsSent}</div>
                            <div className="text-xs text-muted-foreground">sent</div>
                          </div>
                        </td>
                        <td className="p-4 text-sm font-medium">
                          ${user.stats.totalSpent.toLocaleString()}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">User Acquisition</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Organic Search</span>
                    <span>45.2%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Social Media</span>
                    <span>28.7%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Direct</span>
                    <span>15.3%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Referrals</span>
                    <span>10.8%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Demographics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>18-24</span>
                    <span>22.1%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>25-34</span>
                    <span>38.5%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>35-44</span>
                    <span>24.3%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>45+</span>
                    <span>15.1%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Geographic Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>North America</span>
                    <span>52.3%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Europe</span>
                    <span>28.7%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Asia Pacific</span>
                    <span>15.2%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Other</span>
                    <span>3.8%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent User Activity</CardTitle>
              <CardDescription>
                Real-time user actions and system events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{activity.userName}</div>
                      <div className="text-sm text-muted-foreground">{activity.action}</div>
                      <div className="text-xs text-muted-foreground">{activity.details}</div>
                    </div>
                    <div className="text-xs text-muted-foreground">{activity.timestamp}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}