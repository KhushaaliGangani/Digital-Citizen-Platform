"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, Users, Search, Heart, Share2, BookmarkPlus } from "lucide-react"
import { useState } from "react"

const events = [
  {
    id: 1,
    title: "Diwali Festival Celebration",
    description: "Community Diwali celebration with cultural programs, food stalls, and fireworks",
    date: "2024-11-12",
    time: "18:00",
    location: "Central Park, Mumbai",
    category: "Festival",
    organizer: "Mumbai Cultural Society",
    attendees: 1250,
    image: "/diwali-celebration.png",
    isRegistered: false,
  },
  {
    id: 2,
    title: "Digital Literacy Workshop",
    description: "Free workshop on digital banking, UPI payments, and online government services",
    date: "2024-10-25",
    time: "10:00",
    location: "Community Center, Delhi",
    category: "Education",
    organizer: "Digital India Initiative",
    attendees: 85,
    image: "/digital-literacy-workshop.png",
    isRegistered: true,
  },
  {
    id: 3,
    title: "Health Check-up Camp",
    description: "Free health screening, vaccination drive, and health awareness program",
    date: "2024-10-30",
    time: "09:00",
    location: "Government Hospital, Bangalore",
    category: "Health",
    organizer: "Karnataka Health Department",
    attendees: 320,
    image: "/health-checkup-camp.jpg",
    isRegistered: false,
  },
  {
    id: 4,
    title: "Swachh Bharat Drive",
    description: "Community cleanliness drive and tree plantation program",
    date: "2024-11-02",
    time: "07:00",
    location: "Various locations, Chennai",
    category: "Environment",
    organizer: "Chennai Municipal Corporation",
    attendees: 450,
    image: "/cleanliness-drive.jpg",
    isRegistered: true,
  },
  {
    id: 5,
    title: "Startup Networking Meet",
    description: "Networking event for entrepreneurs, investors, and startup enthusiasts",
    date: "2024-11-08",
    time: "15:00",
    location: "Tech Hub, Hyderabad",
    category: "Business",
    organizer: "Hyderabad Startup Community",
    attendees: 180,
    image: "/startup-networking.jpg",
    isRegistered: false,
  },
  {
    id: 6,
    title: "Classical Music Concert",
    description: "Evening of Indian classical music featuring renowned artists",
    date: "2024-11-15",
    time: "19:00",
    location: "Cultural Center, Kolkata",
    category: "Arts",
    organizer: "Bengal Cultural Association",
    attendees: 280,
    image: "/classical-music-concert.png",
    isRegistered: false,
  },
]

const categories = ["All", "Festival", "Education", "Health", "Environment", "Business", "Arts"]

export function CommunityEvents() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [registeredEvents, setRegisteredEvents] = useState(new Set([2, 4]))

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleRegister = (eventId: number) => {
    setRegisteredEvents((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(eventId)) {
        newSet.delete(eventId)
      } else {
        newSet.add(eventId)
      }
      return newSet
    })
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Festival: "bg-orange-100 text-orange-800",
      Education: "bg-blue-100 text-blue-800",
      Health: "bg-green-100 text-green-800",
      Environment: "bg-emerald-100 text-emerald-800",
      Business: "bg-purple-100 text-purple-800",
      Arts: "bg-pink-100 text-pink-800",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Community Events</h1>
          <p className="text-muted-foreground">Discover and participate in local community activities</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="registered">My Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden">
                <div className="aspect-video relative">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className={`absolute top-2 right-2 ${getCategoryColor(event.category)}`}>
                    {event.category}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-2">{event.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {new Date(event.date).toLocaleDateString("en-IN")} at {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{event.attendees} attendees</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Button
                      onClick={() => handleRegister(event.id)}
                      variant={registeredEvents.has(event.id) ? "secondary" : "default"}
                      size="sm"
                    >
                      {registeredEvents.has(event.id) ? "Registered" : "Register"}
                    </Button>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <BookmarkPlus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="registered" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events
              .filter((event) => registeredEvents.has(event.id))
              .map((event) => (
                <Card key={event.id} className="overflow-hidden border-primary">
                  <div className="aspect-video relative">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Registered</Badge>
                  </div>
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{event.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {new Date(event.date).toLocaleDateString("en-IN")} at {event.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Past Events</h3>
            <p className="text-muted-foreground">Events you've attended will appear here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
