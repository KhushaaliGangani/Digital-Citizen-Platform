"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MessageSquare,
  Send,
  Star,
  ThumbsUp,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  FileText,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function CitizenFeedbackSystem() {
  const [feedbackType, setFeedbackType] = useState("")
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const feedbackCategories = [
    { id: "government_services", label: "Government Services", icon: FileText },
    { id: "infrastructure", label: "Infrastructure", icon: AlertCircle },
    { id: "public_transport", label: "Public Transport", icon: Users },
    { id: "healthcare", label: "Healthcare Services", icon: CheckCircle },
    { id: "education", label: "Education", icon: TrendingUp },
    { id: "other", label: "Other", icon: MessageSquare },
  ]

  const recentFeedback = [
    {
      id: "1",
      category: "Government Services",
      title: "PAN Card Application Process",
      description: "The online PAN application process was smooth and efficient.",
      rating: 5,
      status: "resolved",
      date: "2024-12-08",
      response: "Thank you for your feedback. We're glad the process worked well for you.",
    },
    {
      id: "2",
      category: "Infrastructure",
      title: "Street Light Issue",
      description: "Street lights on MG Road are not working properly.",
      rating: 2,
      status: "in_progress",
      date: "2024-12-07",
      response: "We've forwarded your complaint to the municipal corporation. Expected resolution: 3-5 days.",
    },
    {
      id: "3",
      category: "Public Transport",
      title: "Bus Service Improvement",
      description: "Suggest adding more buses during peak hours on Route 45.",
      rating: 3,
      status: "under_review",
      date: "2024-12-06",
      response: null,
    },
  ]

  const feedbackStats = [
    { label: "Total Feedback", value: "1,247", change: "+12%", icon: MessageSquare },
    { label: "Resolved Issues", value: "892", change: "+8%", icon: CheckCircle },
    { label: "Average Rating", value: "4.2", change: "+0.3", icon: Star },
    { label: "Response Time", value: "2.4 days", change: "-0.5", icon: Clock },
  ]

  const handleSubmitFeedback = async () => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Reset form
    setFeedbackType("")
    setRating(0)
    setFeedback("")
    setIsSubmitting(false)

    toast({
      title: "Feedback Submitted Successfully!",
      description: "Thank you for your feedback. You'll receive updates on your registered mobile number.",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-green-100 text-green-800"
      case "in_progress":
        return "bg-blue-100 text-blue-800"
      case "under_review":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-primary-foreground">
        <h1 className="text-2xl font-bold mb-2">Citizen Feedback System</h1>
        <p className="opacity-90">
          Share your experience with government services and help us improve. Your voice matters in building a better
          community.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {feedbackStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-green-600 font-medium">{stat.change}</p>
                </div>
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="submit" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="submit">Submit Feedback</TabsTrigger>
          <TabsTrigger value="track">Track Feedback</TabsTrigger>
        </TabsList>

        <TabsContent value="submit" className="space-y-6">
          {/* Submit Feedback Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Submit New Feedback
              </CardTitle>
              <CardDescription>
                Help us improve government services by sharing your experience and suggestions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Feedback Category</label>
                <Select value={feedbackType} onValueChange={setFeedbackType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {feedbackCategories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        <div className="flex items-center gap-2">
                          <category.icon className="h-4 w-4" />
                          {category.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Overall Rating</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} onClick={() => setRating(star)} className="p-1">
                      <Star
                        className={`h-6 w-6 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">{rating > 0 && `${rating}/5`}</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Your Feedback</label>
                <Textarea
                  placeholder="Please describe your experience, suggestions, or issues in detail..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Your Name (Optional)</label>
                  <Input placeholder="Enter your name" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Contact Number</label>
                  <Input placeholder="Enter your mobile number" />
                </div>
              </div>

              <Button
                onClick={handleSubmitFeedback}
                disabled={!feedbackType || !feedback || isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit Feedback
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="track" className="space-y-6">
          {/* Track Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Your Feedback History
              </CardTitle>
              <CardDescription>
                Track the status of your submitted feedback and see responses from authorities.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentFeedback.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.category} • {item.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(item.status)}>
                          {item.status.replace("_", " ").toUpperCase()}
                        </Badge>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < item.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm mb-3">{item.description}</p>
                    {item.response && (
                      <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                        <p className="text-sm font-medium text-blue-800 mb-1">Official Response:</p>
                        <p className="text-sm text-blue-700">{item.response}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common feedback and complaint categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <AlertCircle className="h-6 w-6" />
              Report Infrastructure Issue
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <ThumbsUp className="h-6 w-6" />
              Appreciate Good Service
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <MessageSquare className="h-6 w-6" />
              General Suggestion
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
