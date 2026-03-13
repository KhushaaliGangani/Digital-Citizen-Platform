"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Building2,
  Users,
  Calendar,
  TrendingUp,
  Star,
  Eye,
  Phone,
  MessageSquare,
  Edit,
  Plus,
  BarChart3,
  ArrowUp,
  ArrowDown,
} from "lucide-react"
import type { User } from "@/lib/auth"

interface BusinessDashboardProps {
  user: User
}

export function BusinessDashboard({ user }: BusinessDashboardProps) {
  const businessStats = [
    {
      title: "Profile Views",
      value: "1,247",
      change: "+12%",
      trend: "up",
      icon: Eye,
      color: "text-blue-600",
    },
    {
      title: "Customer Calls",
      value: "89",
      change: "+8%",
      trend: "up",
      icon: Phone,
      color: "text-green-600",
    },
    {
      title: "Reviews",
      value: "4.8",
      change: "+0.2",
      trend: "up",
      icon: Star,
      color: "text-yellow-600",
    },
    {
      title: "Event Attendees",
      value: "156",
      change: "-5%",
      trend: "down",
      icon: Users,
      color: "text-purple-600",
    },
  ]

  const recentReviews = [
    {
      id: "1",
      customer: "Sarah Johnson",
      rating: 5,
      comment: "Excellent service and friendly staff. Highly recommend!",
      date: "2024-12-08",
      responded: false,
    },
    {
      id: "2",
      customer: "Mike Chen",
      rating: 4,
      comment: "Great food, but the wait time was a bit long.",
      date: "2024-12-07",
      responded: true,
    },
    {
      id: "3",
      customer: "Emily Davis",
      rating: 5,
      comment: "Amazing atmosphere and delicious meals. Will definitely come back!",
      date: "2024-12-06",
      responded: false,
    },
  ]

  const upcomingEvents = [
    {
      id: "1",
      title: "Wine Tasting Evening",
      date: "2024-12-15",
      time: "7:00 PM",
      attendees: 24,
      maxAttendees: 30,
      status: "active",
    },
    {
      id: "2",
      title: "Cooking Class: Italian Basics",
      date: "2024-12-18",
      time: "6:00 PM",
      attendees: 12,
      maxAttendees: 15,
      status: "active",
    },
    {
      id: "3",
      title: "New Year's Eve Celebration",
      date: "2024-12-31",
      time: "9:00 PM",
      attendees: 45,
      maxAttendees: 50,
      status: "almost-full",
    },
  ]

  const businessProfile = {
    name: "Mario's Italian Kitchen",
    category: "Restaurant",
    rating: 4.8,
    totalReviews: 124,
    verified: true,
    completeness: 85,
    address: "123 Main St, Downtown",
    phone: "(555) 123-4567",
    hours: "11:00 AM - 10:00 PM",
  }

  return (
    <div className="space-y-6">
      {/* Business Profile Summary */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-primary-foreground">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">{businessProfile.name}</h1>
            <div className="flex items-center gap-4 mb-3">
              <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">
                {businessProfile.category}
              </Badge>
              {businessProfile.verified && (
                <Badge variant="secondary" className="bg-green-500 text-white">
                  Verified
                </Badge>
              )}
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{businessProfile.rating}</span>
                <span className="opacity-80">({businessProfile.totalReviews} reviews)</span>
              </div>
            </div>
            <p className="opacity-90">Profile Completeness: {businessProfile.completeness}%</p>
            <Progress value={businessProfile.completeness} className="mt-2 bg-primary-foreground/20" />
          </div>
          <Button variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {businessStats.map((stat, index) => (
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reviews */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Recent Reviews
            </CardTitle>
            <CardDescription>Customer feedback and ratings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <div key={review.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium">{review.customer}</h4>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">{review.date}</span>
                      </div>
                    </div>
                    {!review.responded && (
                      <Badge variant="outline" className="text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{review.comment}</p>
                  {!review.responded && (
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Respond
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Reviews
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Events
            </CardTitle>
            <CardDescription>Your scheduled events and activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium">{event.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {event.date} at {event.time}
                      </p>
                    </div>
                    <Badge variant={event.status === "almost-full" ? "destructive" : "secondary"} className="text-xs">
                      {event.status === "almost-full" ? "Almost Full" : "Active"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-medium">{event.attendees}</span>
                      <span className="text-muted-foreground">/{event.maxAttendees} attendees</span>
                    </div>
                    <Progress value={(event.attendees / event.maxAttendees) * 100} className="w-20 h-2" />
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4">
              <Plus className="mr-2 h-4 w-4" />
              Create New Event
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Manage your business presence</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <Building2 className="h-6 w-6" />
              Update Business Info
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <BarChart3 className="h-6 w-6" />
              View Analytics
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <TrendingUp className="h-6 w-6" />
              Promote Business
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
