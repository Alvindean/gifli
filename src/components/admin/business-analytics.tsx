"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  DollarSign,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Users,
  Package,
  Star,
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Filter,
  RefreshCw,
  Target,
  Award,
  Gift,
  CreditCard,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Clock,
  MapPin,
  Smartphone,
  Monitor,
  Tablet
} from 'lucide-react'

interface RevenueMetrics {
  totalRevenue: number
  monthlyRevenue: number
  revenueGrowth: number
  averageOrderValue: number
  totalOrders: number
  conversionRate: number
  customerLifetimeValue: number
  refundRate: number
}

interface SalesData {
  period: string
  revenue: number
  orders: number
  customers: number
  growth: number
}

interface ProductPerformance {
  id: string
  name: string
  category: string
  revenue: number
  units: number
  growth: number
  rating: number
  reviews: number
}

interface CustomerSegment {
  segment: string
  count: number
  revenue: number
  percentage: number
  avgOrderValue: number
  retentionRate: number
}

interface PaymentMethod {
  method: string
  transactions: number
  revenue: number
  percentage: number
  avgAmount: number
}

interface GeographicData {
  region: string
  revenue: number
  orders: number
  customers: number
  growth: number
}

const mockRevenueMetrics: RevenueMetrics = {
  totalRevenue: 2847650.75,
  monthlyRevenue: 234820.50,
  revenueGrowth: 12.5,
  averageOrderValue: 89.45,
  totalOrders: 31847,
  conversionRate: 3.2,
  customerLifetimeValue: 285.60,
  refundRate: 2.1
}

const mockSalesData: SalesData[] = [
  { period: 'Jan 2024', revenue: 198450, orders: 2234, customers: 1876, growth: 8.2 },
  { period: 'Feb 2024', revenue: 215680, orders: 2456, customers: 2012, growth: 8.7 },
  { period: 'Mar 2024', revenue: 234820, orders: 2634, customers: 2198, growth: 8.9 },
  { period: 'Apr 2024', revenue: 256340, orders: 2876, customers: 2345, growth: 9.2 },
  { period: 'May 2024', revenue: 278950, orders: 3124, customers: 2567, growth: 8.8 },
  { period: 'Jun 2024', revenue: 295670, orders: 3298, customers: 2734, growth: 6.0 }
]

const mockProductPerformance: ProductPerformance[] = [
  {
    id: '1',
    name: 'Smart Watch Pro',
    category: 'Electronics',
    revenue: 145680,
    units: 487,
    growth: 15.3,
    rating: 4.8,
    reviews: 234
  },
  {
    id: '2',
    name: 'Wireless Earbuds',
    category: 'Electronics',
    revenue: 98450,
    units: 658,
    growth: 12.7,
    rating: 4.6,
    reviews: 189
  },
  {
    id: '3',
    name: 'Coffee Subscription',
    category: 'Food & Beverage',
    revenue: 87320,
    units: 291,
    growth: 8.9,
    rating: 4.9,
    reviews: 156
  },
  {
    id: '4',
    name: 'Skincare Set',
    category: 'Beauty',
    revenue: 76540,
    units: 383,
    growth: 18.2,
    rating: 4.7,
    reviews: 267
  },
  {
    id: '5',
    name: 'Book Collection',
    category: 'Books',
    revenue: 54320,
    units: 724,
    growth: -2.1,
    rating: 4.5,
    reviews: 98
  }
]

const mockCustomerSegments: CustomerSegment[] = [
  {
    segment: 'Premium Customers',
    count: 1247,
    revenue: 856340,
    percentage: 30.1,
    avgOrderValue: 186.50,
    retentionRate: 89.2
  },
  {
    segment: 'Regular Customers',
    count: 8934,
    revenue: 1456780,
    percentage: 51.2,
    avgOrderValue: 78.30,
    retentionRate: 67.8
  },
  {
    segment: 'New Customers',
    count: 3456,
    revenue: 534530,
    percentage: 18.7,
    avgOrderValue: 45.20,
    retentionRate: 34.5
  }
]

const mockPaymentMethods: PaymentMethod[] = [
  {
    method: 'Credit Card',
    transactions: 18456,
    revenue: 1645780,
    percentage: 57.8,
    avgAmount: 89.20
  },
  {
    method: 'PayPal',
    transactions: 7834,
    revenue: 698450,
    percentage: 24.5,
    avgAmount: 89.15
  },
  {
    method: 'Apple Pay',
    transactions: 3245,
    revenue: 289340,
    percentage: 10.2,
    avgAmount: 89.18
  },
  {
    method: 'Google Pay',
    transactions: 2312,
    revenue: 214080,
    percentage: 7.5,
    avgAmount: 92.60
  }
]

const mockGeographicData: GeographicData[] = [
  {
    region: 'North America',
    revenue: 1489650,
    orders: 16734,
    customers: 8945,
    growth: 12.3
  },
  {
    region: 'Europe',
    revenue: 817340,
    orders: 9156,
    customers: 5234,
    growth: 8.7
  },
  {
    region: 'Asia Pacific',
    revenue: 432180,
    orders: 4823,
    customers: 2876,
    growth: 15.6
  },
  {
    region: 'Latin America',
    revenue: 108480,
    orders: 1134,
    customers: 678,
    growth: 22.1
  }
]

export function BusinessAnalytics() {
  const [activeTab, setActiveTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('30d')
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 2000)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <BarChart3 className="h-6 w-6" />
            Business Analytics
          </h2>
          <p className="text-muted-foreground">
            Track revenue, sales performance, and business metrics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border rounded-md text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockRevenueMetrics.totalRevenue)}</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {formatPercentage(mockRevenueMetrics.revenueGrowth)} from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRevenueMetrics.totalOrders.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Avg. {formatCurrency(mockRevenueMetrics.averageOrderValue)} per order
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockRevenueMetrics.conversionRate}%</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3" />
              +0.3% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer LTV</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(mockRevenueMetrics.customerLifetimeValue)}</div>
            <p className="text-xs text-muted-foreground">
              {mockRevenueMetrics.refundRate}% refund rate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="geography">Geography</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Monthly revenue over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockSalesData.map((data, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm font-medium">{data.period}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatCurrency(data.revenue)}</div>
                        <div className={`text-xs flex items-center gap-1 ${
                          data.growth > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {data.growth > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {formatPercentage(data.growth)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key business indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Revenue Growth</span>
                    <span className="text-sm text-green-600">{formatPercentage(mockRevenueMetrics.revenueGrowth)}</span>
                  </div>
                  <Progress value={mockRevenueMetrics.revenueGrowth * 5} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Conversion Rate</span>
                    <span className="text-sm">{mockRevenueMetrics.conversionRate}%</span>
                  </div>
                  <Progress value={mockRevenueMetrics.conversionRate * 10} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Customer Satisfaction</span>
                    <span className="text-sm">94.2%</span>
                  </div>
                  <Progress value={94.2} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Return Rate</span>
                    <span className="text-sm text-red-600">{mockRevenueMetrics.refundRate}%</span>
                  </div>
                  <Progress value={mockRevenueMetrics.refundRate * 10} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Products</CardTitle>
              <CardDescription>Products ranked by revenue and growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProductPerformance.map((product, index) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium">
                        #{index + 1}
                      </div>
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">{product.category}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <div className="font-medium">{formatCurrency(product.revenue)}</div>
                        <div className="text-muted-foreground">Revenue</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{product.units}</div>
                        <div className="text-muted-foreground">Units</div>
                      </div>
                      <div className="text-center">
                        <div className={`font-medium flex items-center gap-1 ${
                          product.growth > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {product.growth > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {formatPercentage(product.growth)}
                        </div>
                        <div className="text-muted-foreground">Growth</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {product.rating}
                        </div>
                        <div className="text-muted-foreground">{product.reviews} reviews</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Customer Segments</CardTitle>
                <CardDescription>Revenue breakdown by customer type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCustomerSegments.map((segment, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{segment.segment}</span>
                        <span className="text-sm">{formatCurrency(segment.revenue)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{segment.count.toLocaleString()} customers</span>
                        <span>{segment.percentage}% of total</span>
                      </div>
                      <Progress value={segment.percentage} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>AOV: {formatCurrency(segment.avgOrderValue)}</span>
                        <span>Retention: {segment.retentionRate}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Behavior</CardTitle>
                <CardDescription>Key customer metrics and trends</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Average Order Value</span>
                  <span className="text-sm">{formatCurrency(mockRevenueMetrics.averageOrderValue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Purchase Frequency</span>
                  <span className="text-sm">2.3 orders/month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Customer Lifetime Value</span>
                  <span className="text-sm">{formatCurrency(mockRevenueMetrics.customerLifetimeValue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Churn Rate</span>
                  <span className="text-sm text-red-600">5.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Net Promoter Score</span>
                  <span className="text-sm text-green-600">72</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Repeat Purchase Rate</span>
                  <span className="text-sm">68.5%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Transaction breakdown by payment type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPaymentMethods.map((method, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{method.method}</span>
                        <span className="text-sm">{formatCurrency(method.revenue)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{method.transactions.toLocaleString()} transactions</span>
                        <span>{method.percentage}% of total</span>
                      </div>
                      <Progress value={method.percentage} className="h-2" />
                      <div className="text-xs text-muted-foreground">
                        Avg: {formatCurrency(method.avgAmount)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Analytics</CardTitle>
                <CardDescription>Payment processing metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Success Rate</span>
                  <span className="text-sm text-green-600">98.7%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Failed Transactions</span>
                  <span className="text-sm text-red-600">1.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Processing Time</span>
                  <span className="text-sm">1.2s avg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Chargeback Rate</span>
                  <span className="text-sm text-yellow-600">0.08%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Processing Fees</span>
                  <span className="text-sm">2.9% + $0.30</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Fraud Detection</span>
                  <span className="text-sm text-green-600">99.2% accuracy</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Geography Tab */}
        <TabsContent value="geography" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Geographic Performance</CardTitle>
              <CardDescription>Revenue and growth by region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockGeographicData.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{region.region}</div>
                        <div className="text-sm text-muted-foreground">
                          {region.customers.toLocaleString()} customers
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <div className="font-medium">{formatCurrency(region.revenue)}</div>
                        <div className="text-muted-foreground">Revenue</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{region.orders.toLocaleString()}</div>
                        <div className="text-muted-foreground">Orders</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium text-green-600 flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {formatPercentage(region.growth)}
                        </div>
                        <div className="text-muted-foreground">Growth</div>
                      </div>
                    </div>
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