"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Star, MessageSquare, Gift, Users, Send, Reply, ThumbsUp, Award } from "lucide-react"
import { useState } from "react"

const customerReviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    comment: "Excellent food and service! The pasta was authentic and delicious.",
    date: "2024-10-18",
    replied: true,
    helpful: 12,
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    rating: 4,
    comment: "Good ambiance and tasty food. Slightly expensive but worth it.",
    date: "2024-10-15",
    replied: false,
    helpful: 8,
  },
  {
    id: 3,
    name: "Anita Patel",
    rating: 5,
    comment: "Amazing wine selection and knowledgeable staff. Will definitely come back!",
    date: "2024-10-12",
    replied: true,
    helpful: 15,
  },
]

const loyaltyMembers = [
  {
    id: 1,
    name: "Vikram Singh",
    email: "vikram@email.com",
    points: 1250,
    tier: "Gold",
    visits: 18,
    totalSpent: 25400,
    lastVisit: "2024-10-20",
  },
  {
    id: 2,
    name: "Meera Joshi",
    email: "meera@email.com",
    points: 890,
    tier: "Silver",
    visits: 12,
    totalSpent: 18200,
    lastVisit: "2024-10-18",
  },
  {
    id: 3,
    name: "Arjun Reddy",
    email: "arjun@email.com",
    points: 2100,
    tier: "Platinum",
    visits: 25,
    totalSpent: 42000,
    lastVisit: "2024-10-22",
  },
]

export function CustomerEngagement() {
  const [replyText, setReplyText] = useState("")
  const [broadcastMessage, setBroadcastMessage] = useState("")

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return "bg-purple-100 text-purple-800"
      case "Gold":
        return "bg-yellow-100 text-yellow-800"
      case "Silver":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Customer Engagement</h1>
          <p className="text-muted-foreground">Manage customer relationships and build loyalty</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">147</div>
            <p className="text-xs text-muted-foreground">+12 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6</div>
            <p className="text-xs text-muted-foreground">+0.2 from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Loyalty Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">+7 new members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">+5% improvement</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="reviews" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="reviews">Reviews & Feedback</TabsTrigger>
          <TabsTrigger value="loyalty">Loyalty Program</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
          <TabsTrigger value="rewards">Rewards & Offers</TabsTrigger>
        </TabsList>

        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Customer Reviews
              </CardTitle>
              <CardDescription>Respond to customer feedback and build relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customerReviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{review.name}</h4>
                          <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                        </div>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <Badge variant={review.replied ? "default" : "secondary"}>
                        {review.replied ? "Replied" : "Pending"}
                      </Badge>
                    </div>

                    <p className="text-sm">{review.comment}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="h-4 w-4" />
                          {review.helpful} helpful
                        </span>
                      </div>
                      {!review.replied && (
                        <Button size="sm" variant="outline">
                          <Reply className="mr-2 h-4 w-4" />
                          Reply
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="loyalty" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Loyalty Program Overview
                </CardTitle>
                <CardDescription>Track your loyalty program performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Program Enrollment</span>
                    <span>89 members</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">12</div>
                    <div className="text-xs text-muted-foreground">Platinum</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">28</div>
                    <div className="text-xs text-muted-foreground">Gold</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-600">49</div>
                    <div className="text-xs text-muted-foreground">Silver</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Loyalty Members</CardTitle>
                <CardDescription>Your most valuable customers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {loyaltyMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-sm">{member.name}</h4>
                          <Badge className={getTierColor(member.tier)} variant="secondary">
                            {member.tier}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {member.visits} visits • ₹{member.totalSpent.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-sm">{member.points} pts</div>
                        <div className="text-xs text-muted-foreground">{member.lastVisit}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="communication" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5" />
                  Broadcast Message
                </CardTitle>
                <CardDescription>Send updates to all your customers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea
                    placeholder="Write your message to customers..."
                    value={broadcastMessage}
                    onChange={(e) => setBroadcastMessage(e.target.value)}
                    rows={4}
                  />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Send className="mr-2 h-4 w-4" />
                    Send to All
                  </Button>
                  <Button variant="outline">Send to Loyalty Members</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Communication Stats</CardTitle>
                <CardDescription>Your customer communication metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Messages Sent</span>
                    <span className="font-medium">156 this month</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Open Rate</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Response Rate</span>
                    <span className="font-medium">34%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Customer Satisfaction</span>
                    <span className="font-medium">4.6/5</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5" />
                Rewards & Offers Management
              </CardTitle>
              <CardDescription>Create and manage customer rewards and promotional offers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-4">
                  <h4 className="font-medium">Active Offers</h4>
                  <div className="space-y-2">
                    <div className="p-3 border rounded-lg bg-green-50 border-green-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-medium text-green-900">Happy Hour Special</h5>
                          <p className="text-sm text-green-700">20% off on all drinks 5-7 PM</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg bg-blue-50 border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-medium text-blue-900">Loyalty Bonus</h5>
                          <p className="text-sm text-blue-700">Double points on weekends</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Create New Offer</h4>
                  <div className="space-y-3">
                    <Input placeholder="Offer title" />
                    <Textarea placeholder="Offer description" rows={2} />
                    <div className="grid grid-cols-2 gap-2">
                      <Input placeholder="Discount %" />
                      <Input type="date" />
                    </div>
                    <Button className="w-full">
                      <Gift className="mr-2 h-4 w-4" />
                      Create Offer
                    </Button>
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
