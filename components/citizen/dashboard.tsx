"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  FileText,
  Calendar,
  Bus,
  AlertTriangle,
  CreditCard,
  Vote,
  Clock,
  MapPin,
  Phone,
  CheckCircle,
  ArrowRight,
} from "lucide-react"
import type { User } from "@/lib/auth"

interface CitizenDashboardProps {
  user: User
}

export function CitizenDashboard({ user }: CitizenDashboardProps) {
  const quickActions = [
    {
      title: "Pay Utility Bills",
      description: "Water, electricity, and waste management",
      icon: CreditCard,
      color: "bg-blue-500",
      href: "/payments",
    },
    {
      title: "Report Issue",
      description: "Street lights, potholes, noise complaints",
      icon: AlertTriangle,
      color: "bg-orange-500",
      href: "/report",
    },
    {
      title: "Book Appointment",
      description: "DMV, permits, licenses",
      icon: Calendar,
      color: "bg-green-500",
      href: "/appointments",
    },
    {
      title: "Emergency Services",
      description: "Police, fire, ambulance",
      icon: Phone,
      color: "bg-red-500",
      href: "/emergency",
    },
  ]

  const recentServices = [
    {
      id: "1",
      title: "Property Tax Payment",
      status: "completed",
      date: "2024-12-08",
      amount: "$1,245.00",
    },
    {
      id: "2",
      title: "Business License Renewal",
      status: "pending",
      date: "2024-12-10",
      amount: "$150.00",
    },
    {
      id: "3",
      title: "Parking Permit Application",
      status: "in-review",
      date: "2024-12-05",
      amount: "$25.00",
    },
  ]

  const upcomingEvents = [
    {
      id: "1",
      title: "City Council Meeting",
      date: "2024-12-15",
      time: "7:00 PM",
      location: "City Hall",
      category: "Government",
    },
    {
      id: "2",
      title: "Community Clean-up Day",
      date: "2024-12-18",
      time: "9:00 AM",
      location: "Central Park",
      category: "Community",
    },
    {
      id: "3",
      title: "Holiday Market",
      date: "2024-12-20",
      time: "10:00 AM",
      location: "Main Street",
      category: "Event",
    },
  ]

  const transportUpdates = [
    {
      route: "Bus Route 42",
      status: "On Time",
      nextArrival: "5 min",
      type: "normal",
    },
    {
      route: "Metro Line A",
      status: "Delayed",
      nextArrival: "12 min",
      type: "warning",
    },
    {
      route: "Bus Route 15",
      status: "On Time",
      nextArrival: "8 min",
      type: "normal",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "in-review":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section - Using solid blue background for proper contrast */}
      <div className="bg-blue-600 rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-2 text-white">Welcome back, {user.name}!</h1>
        <p className="text-blue-100 mb-3">Your civic impact score: 85/100 - Keep up the great community engagement!</p>
        <Progress value={85} className="mt-3 bg-blue-500/30" />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className={`${action.color} p-2 rounded-lg`}>
                    <action.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{action.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Services */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Recent Services
            </CardTitle>
            <CardDescription>Your recent government service requests and payments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentServices.map((service) => (
                <div key={service.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{service.title}</h4>
                    <p className="text-xs text-muted-foreground">{service.date}</p>
                  </div>
                  <div className="text-right">
                    <Badge className={`text-xs ${getStatusColor(service.status)}`}>{service.status}</Badge>
                    <p className="text-sm font-medium mt-1">{service.amount}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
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
            <CardDescription>Community events and government meetings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Calendar className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{event.title}</h4>
                    <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.date} at {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </span>
                    </div>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {event.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Events
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Public Transport */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bus className="h-5 w-5" />
              Public Transport
            </CardTitle>
            <CardDescription>Real-time updates for your routes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transportUpdates.map((transport, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-sm">{transport.route}</h4>
                    <p className="text-xs text-muted-foreground">{transport.status}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{transport.nextArrival}</p>
                    <div
                      className={`w-2 h-2 rounded-full mt-1 ml-auto ${
                        transport.type === "warning" ? "bg-yellow-500" : "bg-green-500"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View Route Planner
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        {/* Emergency & Safety */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Emergency & Safety
            </CardTitle>
            <CardDescription>Quick access to emergency services</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                <Phone className="mr-2 h-4 w-4" />
                Emergency Call (911)
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">
                  <AlertTriangle className="mr-2 h-3 w-3" />
                  Report Issue
                </Button>
                <Button variant="outline" size="sm">
                  <MapPin className="mr-2 h-3 w-3" />
                  Share Location
                </Button>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">All Systems Operational</span>
                </div>
                <p className="text-xs text-green-600 mt-1">Emergency services are fully operational in your area</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Civic Engagement */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Vote className="h-5 w-5" />
            Civic Engagement
          </CardTitle>
          <CardDescription>Participate in your community's decision-making</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900">Active Poll</h4>
              <p className="text-sm text-blue-700 mt-1">Should we extend library hours?</p>
              <Button size="sm" className="mt-3 bg-blue-600 hover:bg-blue-700">
                Vote Now
              </Button>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-900">Budget Proposal</h4>
              <p className="text-sm text-green-700 mt-1">2025 Parks & Recreation funding</p>
              <Button size="sm" variant="outline" className="mt-3 border-green-600 text-green-600 bg-transparent">
                Review
              </Button>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h4 className="font-medium text-purple-900">Community Forum</h4>
              <p className="text-sm text-purple-700 mt-1">Join the discussion on local issues</p>
              <Button size="sm" variant="outline" className="mt-3 border-purple-600 text-purple-600 bg-transparent">
                Participate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
