"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Eye, Phone, Star, Users, Calendar, MapPin, Clock, ArrowUp, ArrowDown } from "lucide-react"

export function BusinessAnalytics() {
  const monthlyViews = [
    { month: "Jan", views: 1200, calls: 45, reviews: 8 },
    { month: "Feb", views: 1350, calls: 52, reviews: 12 },
    { month: "Mar", views: 1180, calls: 38, reviews: 6 },
    { month: "Apr", views: 1420, calls: 61, reviews: 15 },
    { month: "May", views: 1680, calls: 73, reviews: 18 },
    { month: "Jun", views: 1890, calls: 89, reviews: 22 },
  ]

  const trafficSources = [
    { name: "Direct Search", value: 45, color: "#0ea5e9" },
    { name: "Google Maps", value: 30, color: "#10b981" },
    { name: "Social Media", value: 15, color: "#f59e0b" },
    { name: "Referrals", value: 10, color: "#ef4444" },
  ]

  const peakHours = [
    { hour: "9 AM", visits: 12 },
    { hour: "10 AM", visits: 18 },
    { hour: "11 AM", visits: 25 },
    { hour: "12 PM", visits: 45 },
    { hour: "1 PM", visits: 52 },
    { hour: "2 PM", visits: 38 },
    { hour: "3 PM", visits: 28 },
    { hour: "4 PM", visits: 22 },
    { hour: "5 PM", visits: 35 },
    { hour: "6 PM", visits: 48 },
    { hour: "7 PM", visits: 42 },
    { hour: "8 PM", visits: 35 },
  ]

  const keyMetrics = [
    {
      title: "Total Profile Views",
      value: "8,247",
      change: "+15.2%",
      trend: "up",
      icon: Eye,
      period: "Last 30 days",
    },
    {
      title: "Customer Calls",
      value: "342",
      change: "+8.7%",
      trend: "up",
      icon: Phone,
      period: "Last 30 days",
    },
    {
      title: "Average Rating",
      value: "4.8",
      change: "+0.2",
      trend: "up",
      icon: Star,
      period: "All time",
    },
    {
      title: "Event Attendees",
      value: "156",
      change: "-5.3%",
      trend: "down",
      icon: Users,
      period: "Last 30 days",
    },
  ]

  const topSearchTerms = [
    { term: "Italian restaurant", count: 245 },
    { term: "Pizza near me", count: 189 },
    { term: "Family dining", count: 156 },
    { term: "Takeout food", count: 134 },
    { term: "Authentic Italian", count: 98 },
  ]

  const customerDemographics = [
    { age: "18-24", percentage: 15 },
    { age: "25-34", percentage: 35 },
    { age: "35-44", percentage: 28 },
    { age: "45-54", percentage: 15 },
    { age: "55+", percentage: 7 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Business Analytics</h1>
          <p className="text-muted-foreground">Track your business performance and customer engagement</p>
        </div>
        <Select defaultValue="30days">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Last 7 days</SelectItem>
            <SelectItem value="30days">Last 30 days</SelectItem>
            <SelectItem value="90days">Last 90 days</SelectItem>
            <SelectItem value="1year">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {keyMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.title}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {metric.trend === "up" ? (
                      <ArrowUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-600" />
                    )}
                    <span
                      className={`text-xs font-medium ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}
                    >
                      {metric.change}
                    </span>
                    <span className="text-xs text-muted-foreground">{metric.period}</span>
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-primary/10">
                  <metric.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="traffic">Traffic Sources</TabsTrigger>
          <TabsTrigger value="customers">Customer Insights</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Performance</CardTitle>
                <CardDescription>Views, calls, and reviews over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyViews}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="views" stroke="#0ea5e9" strokeWidth={2} />
                    <Line type="monotone" dataKey="calls" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Peak Hours</CardTitle>
                <CardDescription>Customer activity throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={peakHours}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="visits" fill="#0ea5e9" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Traffic Sources</CardTitle>
                <CardDescription>Where your customers find you</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={trafficSources}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {trafficSources.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Search Terms</CardTitle>
                <CardDescription>What customers search for to find you</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topSearchTerms.map((term, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{term.term}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${(term.count / 245) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground w-8">{term.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Demographics</CardTitle>
                <CardDescription>Age distribution of your customers</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={customerDemographics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="age" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="percentage" fill="#0ea5e9" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Behavior</CardTitle>
                <CardDescription>How customers interact with your listing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Eye className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">Profile Views</span>
                    </div>
                    <Badge variant="secondary">1,247 this month</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-green-600" />
                      <span className="font-medium">Phone Calls</span>
                    </div>
                    <Badge variant="secondary">89 this month</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-red-600" />
                      <span className="font-medium">Direction Requests</span>
                    </div>
                    <Badge variant="secondary">156 this month</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-purple-600" />
                      <span className="font-medium">Hours Viewed</span>
                    </div>
                    <Badge variant="secondary">234 this month</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Insights</CardTitle>
              <CardDescription>Recommendations to improve your business visibility</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 border rounded-lg bg-green-50 border-green-200">
                  <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-900">Great Performance</h4>
                    <p className="text-sm text-green-700">
                      Your profile views increased by 15% this month. Keep up the good work!
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 border rounded-lg bg-yellow-50 border-yellow-200">
                  <Star className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900">Opportunity</h4>
                    <p className="text-sm text-yellow-700">
                      Encourage satisfied customers to leave reviews. You're close to reaching 150 reviews!
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 border rounded-lg bg-blue-50 border-blue-200">
                  <Calendar className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Suggestion</h4>
                    <p className="text-sm text-blue-700">
                      Consider hosting more events during weekends when customer engagement is highest.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
