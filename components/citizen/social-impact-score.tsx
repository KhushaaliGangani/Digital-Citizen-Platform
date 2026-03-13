"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Trophy, Star, Users, Calendar, MessageSquare, AlertTriangle, Award, TrendingUp } from "lucide-react"

interface Activity {
  id: string
  type: "event" | "volunteer" | "feedback" | "report"
  title: string
  points: number
  date: Date
  status: "completed" | "verified" | "pending"
}

export default function SocialImpactScore() {
  const [currentScore] = useState(1250)
  const [level] = useState("Gold Citizen")
  const [nextLevelPoints] = useState(1500)
  const [rank] = useState(47)
  const [totalUsers] = useState(15420)

  const activities: Activity[] = [
    {
      id: "1",
      type: "event",
      title: "Attended Digital Literacy Workshop",
      points: 50,
      date: new Date("2024-01-15"),
      status: "verified",
    },
    {
      id: "2",
      type: "volunteer",
      title: "Volunteered at Cleanliness Drive",
      points: 100,
      date: new Date("2024-01-10"),
      status: "verified",
    },
    {
      id: "3",
      type: "feedback",
      title: "Provided Service Feedback",
      points: 25,
      date: new Date("2024-01-08"),
      status: "completed",
    },
    {
      id: "4",
      type: "report",
      title: "Reported Pothole on MG Road",
      points: 75,
      date: new Date("2024-01-05"),
      status: "verified",
    },
    {
      id: "5",
      type: "event",
      title: "Participated in Tree Plantation",
      points: 80,
      date: new Date("2024-01-03"),
      status: "verified",
    },
  ]

  const achievements = [
    { title: "Community Champion", description: "Attended 10+ community events", icon: Trophy, earned: true },
    { title: "Feedback Hero", description: "Provided 50+ service feedbacks", icon: MessageSquare, earned: true },
    { title: "Civic Reporter", description: "Reported 20+ civic issues", icon: AlertTriangle, earned: true },
    { title: "Volunteer Star", description: "Volunteered 100+ hours", icon: Star, earned: false },
    { title: "Digital Ambassador", description: "Helped 25+ citizens digitally", icon: Users, earned: false },
    {
      title: "Sustainability Advocate",
      description: "Participated in 15+ green initiatives",
      icon: Award,
      earned: false,
    },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "event":
        return Calendar
      case "volunteer":
        return Users
      case "feedback":
        return MessageSquare
      case "report":
        return AlertTriangle
      default:
        return Star
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "event":
        return "bg-blue-100 text-blue-800"
      case "volunteer":
        return "bg-green-100 text-green-800"
      case "feedback":
        return "bg-yellow-100 text-yellow-800"
      case "report":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const progressPercentage = (currentScore / nextLevelPoints) * 100

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-500" />
              Civic Impact Score
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{currentScore}</div>
            <Badge variant="secondary" className="mb-4">
              {level}
            </Badge>
            <Progress value={progressPercentage} className="mb-2" />
            <p className="text-sm text-gray-600">{nextLevelPoints - currentScore} points to Platinum Citizen</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <TrendingUp className="h-6 w-6 text-green-500" />
              City Ranking
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">#{rank}</div>
            <p className="text-sm text-gray-600 mb-4">out of {totalUsers.toLocaleString()} citizens</p>
            <Badge variant="outline" className="bg-green-50 text-green-700">
              Top 1% Citizen
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Award className="h-6 w-6 text-purple-500" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">
              {achievements.filter((a) => a.earned).length}/{achievements.length}
            </div>
            <p className="text-sm text-gray-600 mb-4">Badges Earned</p>
            <Button variant="outline" size="sm">
              View All Badges
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Civic Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.map((activity) => {
              const IconComponent = getActivityIcon(activity.type)
              return (
                <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${getActivityColor(activity.type)}`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-medium">{activity.title}</h4>
                      <p className="text-sm text-gray-600">{activity.date.toLocaleDateString("en-IN")}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-600">+{activity.points} pts</div>
                    <Badge variant={activity.status === "verified" ? "default" : "secondary"} className="text-xs">
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Achievements Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Achievement Badges</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <div
                  key={index}
                  className={`p-4 border rounded-lg text-center ${
                    achievement.earned
                      ? "bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200"
                      : "bg-gray-50 border-gray-200 opacity-60"
                  }`}
                >
                  <div
                    className={`inline-flex p-3 rounded-full mb-3 ${
                      achievement.earned ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h4 className="font-medium mb-2">{achievement.title}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  {achievement.earned && <Badge className="mt-2 bg-yellow-500 text-white">Earned</Badge>}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Point Earning Guide */}
      <Card>
        <CardHeader>
          <CardTitle>How to Earn Points</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Community Participation</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Attend community events</span>
                  <span className="font-medium text-blue-600">50-100 pts</span>
                </li>
                <li className="flex justify-between">
                  <span>Volunteer for city initiatives</span>
                  <span className="font-medium text-blue-600">75-150 pts</span>
                </li>
                <li className="flex justify-between">
                  <span>Participate in surveys</span>
                  <span className="font-medium text-blue-600">25-50 pts</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">Civic Engagement</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Report civic issues</span>
                  <span className="font-medium text-blue-600">50-100 pts</span>
                </li>
                <li className="flex justify-between">
                  <span>Provide service feedback</span>
                  <span className="font-medium text-blue-600">25-50 pts</span>
                </li>
                <li className="flex justify-between">
                  <span>Help other citizens</span>
                  <span className="font-medium text-blue-600">30-75 pts</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
