"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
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
import {
  Shield,
  Users,
  Building2,
  AlertTriangle,
  FileText,
  MessageSquare,
  ArrowUp,
  ArrowDown,
  Activity,
  CheckCircle,
  XCircle,
} from "lucide-react"
import type { User } from "@/lib/auth"

interface AdminDashboardProps {
  user: User
}

export function AdminDashboard({ user }: AdminDashboardProps) {
  const cityStats = [
    {
      title: "Total Citizens",
      value: "24,847",
      change: "+3.2%",
      trend: "up",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Active Businesses",
      value: "1,234",
      change: "+5.8%",
      trend: "up",
      icon: Building2,
      color: "text-green-600",
    },
    {
      title: "Service Requests",
      value: "156",
      change: "-12%",
      trend: "down",
      icon: FileText,
      color: "text-orange-600",
    },
    {
      title: "Emergency Alerts",
      value: "3",
      change: "+2",
      trend: "up",
      icon: AlertTriangle,
      color: "text-red-600",
    },
  ]

  const serviceUsage = [
    { service: "Document Requests", count: 1245, percentage: 35 },
    { service: "Bill Payments", count: 987, percentage: 28 },
    { service: "Permit Applications", count: 654, percentage: 18 },
    { service: "Event Registrations", count: 432, percentage: 12 },
    { service: "Issue Reports", count: 234, percentage: 7 },
  ]

  const monthlyActivity = [
    { month: "Jan", citizens: 1200, businesses: 45, services: 890 },
    { month: "Feb", citizens: 1350, businesses: 52, services: 1020 },
    { month: "Mar", citizens: 1180, businesses: 38, services: 950 },
    { month: "Apr", citizens: 1420, businesses: 61, services: 1150 },
    { month: "May", citizens: 1680, businesses: 73, services: 1340 },
    { month: "Jun", citizens: 1890, businesses: 89, services: 1520 },
  ]

  const demographicData = [
    { name: "18-24", value: 15, color: "#0ea5e9" },
    { name: "25-34", value: 35, color: "#10b981" },
    { name: "35-44", value: 28, color: "#f59e0b" },
    { name: "45-54", value: 15, color: "#ef4444" },
    { name: "55+", value: 7, color: "#8b5cf6" },
  ]

  const recentActivities = [
    {
      id: "1",
      type: "user_registration",
      description: "New citizen registered: John Smith",
      timestamp: "2 minutes ago",
      status: "success",
    },
    {
      id: "2",
      type: "business_verification",
      description: "Business verified: Green Valley Pharmacy",
      timestamp: "15 minutes ago",
      status: "success",
    },
    {
      id: "3",
      type: "service_request",
      description: "Emergency service request in Downtown",
      timestamp: "1 hour ago",
      status: "warning",
    },
    {
      id: "4",
      type: "content_moderation",
      description: "Review flagged for inappropriate content",
      timestamp: "2 hours ago",
      status: "error",
    },
    {
      id: "5",
      type: "system_update",
      description: "Platform maintenance completed",
      timestamp: "3 hours ago",
      status: "success",
    },
  ]

  const pendingApprovals = [
    {
      id: "1",
      type: "Business Registration",
      item: "TechFix Solutions",
      submittedBy: "Sarah Johnson",
      date: "2024-12-08",
      priority: "high",
    },
    {
      id: "2",
      type: "Event Listing",
      item: "Community Clean-up Day",
      submittedBy: "City Parks Dept",
      date: "2024-12-07",
      priority: "medium",
    },
    {
      id: "3",
      type: "Content Report",
      item: "Inappropriate Review",
      submittedBy: "Mario's Italian Kitchen",
      date: "2024-12-06",
      priority: "low",
    },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "user_registration":
        return <Users className="h-4 w-4" />
      case "business_verification":
        return <Building2 className="h-4 w-4" />
      case "service_request":
        return <FileText className="h-4 w-4" />
      case "content_moderation":
        return <MessageSquare className="h-4 w-4" />
      case "system_update":
        return <Activity className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-green-600"
      case "warning":
        return "text-yellow-600"
      case "error":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-blue-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">City Administration Dashboard</h1>
            <p className="text-blue-100">Welcome back, {user.name}. Here's your city overview.</p>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8" />
            <Badge variant="secondary" className="bg-blue-500/30 text-white border-blue-400">
              Administrator
            </Badge>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cityStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {stat.trend === "up" ? (
                      <ArrowUp className="h-3 w-3 text-green-600" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-600" />
                    )}
                    <span className={`text-xs font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="approvals">Pending Approvals</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Service Usage */}
            <Card>
              <CardHeader>
                <CardTitle>Most Used Services</CardTitle>
                <CardDescription>Popular government services this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {serviceUsage.map((service, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">{service.service}</span>
                          <span className="text-sm text-muted-foreground">{service.count}</span>
                        </div>
                        <Progress value={service.percentage} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Demographics */}
            <Card>
              <CardHeader>
                <CardTitle>User Demographics</CardTitle>
                <CardDescription>Age distribution of platform users</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={demographicData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {demographicData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Activity Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Activity Trends</CardTitle>
              <CardDescription>Monthly user engagement and service usage</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyActivity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="citizens" stroke="#0ea5e9" strokeWidth={2} name="Citizens" />
                  <Line type="monotone" dataKey="businesses" stroke="#10b981" strokeWidth={2} name="Businesses" />
                  <Line type="monotone" dataKey="services" stroke="#f59e0b" strokeWidth={2} name="Services" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent System Activity</CardTitle>
              <CardDescription>Latest platform events and user actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className={`p-1 rounded ${getStatusColor(activity.status)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.description}</p>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                    <Badge
                      variant={
                        activity.status === "success"
                          ? "secondary"
                          : activity.status === "warning"
                            ? "destructive"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pending Approvals</CardTitle>
              <CardDescription>Items requiring administrative review</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{item.item}</h4>
                        <Badge className={getPriorityColor(item.priority)}>{item.priority}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.type}</p>
                      <p className="text-xs text-muted-foreground">
                        Submitted by {item.submittedBy} on {item.date}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                      <Button size="sm">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Service Performance</CardTitle>
                <CardDescription>Response times and completion rates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Average Response Time</h4>
                      <p className="text-sm text-muted-foreground">Government services</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">2.3 days</p>
                      <p className="text-xs text-green-600">-15% from last month</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Completion Rate</h4>
                      <p className="text-sm text-muted-foreground">Service requests</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">94.2%</p>
                      <p className="text-xs text-green-600">+2% from last month</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">User Satisfaction</h4>
                      <p className="text-sm text-muted-foreground">Platform rating</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">4.6/5</p>
                      <p className="text-xs text-green-600">+0.1 from last month</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Platform performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Server Uptime</span>
                      <span className="text-sm">99.9%</span>
                    </div>
                    <Progress value={99.9} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Database Performance</span>
                      <span className="text-sm">98.5%</span>
                    </div>
                    <Progress value={98.5} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">API Response Time</span>
                      <span className="text-sm">95.2%</span>
                    </div>
                    <Progress value={95.2} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">User Experience Score</span>
                      <span className="text-sm">92.8%</span>
                    </div>
                    <Progress value={92.8} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
