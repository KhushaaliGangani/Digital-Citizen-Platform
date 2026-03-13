"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Vote, MessageSquare, FileText, Users, TrendingUp, CheckCircle, Clock } from "lucide-react"
import { useState } from "react"

const activePolls = [
  {
    id: 1,
    title: "Should the city extend library hours to 10 PM?",
    description: "Proposal to extend public library operating hours for better accessibility",
    options: [
      { text: "Yes, extend to 10 PM", votes: 1247, percentage: 68 },
      { text: "No, keep current hours", votes: 423, percentage: 23 },
      { text: "Extend only on weekdays", votes: 165, percentage: 9 },
    ],
    totalVotes: 1835,
    endDate: "2024-11-30",
    category: "Public Services",
    hasVoted: false,
  },
  {
    id: 2,
    title: "Priority for next year's budget allocation?",
    description: "Help decide where the city should focus its spending in 2025",
    options: [
      { text: "Road infrastructure", votes: 892, percentage: 45 },
      { text: "Public transportation", votes: 654, percentage: 33 },
      { text: "Parks and recreation", votes: 434, percentage: 22 },
    ],
    totalVotes: 1980,
    endDate: "2024-12-15",
    category: "Budget",
    hasVoted: true,
  },
]

const petitions = [
  {
    id: 1,
    title: "Install Traffic Light at School Crossing",
    description:
      "Request for traffic light installation at the busy intersection near Central School for student safety",
    signatures: 1247,
    target: 2000,
    daysLeft: 15,
    category: "Safety",
    status: "active",
    signed: false,
  },
  {
    id: 2,
    title: "Create Dog Park in Sector 15",
    description: "Proposal to convert unused land in Sector 15 into a dedicated dog park for pet owners",
    signatures: 856,
    target: 1500,
    daysLeft: 22,
    category: "Recreation",
    status: "active",
    signed: true,
  },
]

const proposals = [
  {
    id: 1,
    title: "Smart Waste Management System",
    author: "Priya Sharma",
    description: "Implementation of IoT-based smart bins with real-time monitoring and optimized collection routes",
    votes: 234,
    comments: 45,
    status: "under-review",
    date: "2024-10-15",
    category: "Environment",
  },
  {
    id: 2,
    title: "Free WiFi in Public Parks",
    author: "Rajesh Kumar",
    description: "Provide free high-speed internet access in all major public parks to promote digital inclusion",
    votes: 189,
    comments: 32,
    status: "approved",
    date: "2024-10-12",
    category: "Technology",
  },
]

export function CivicEngagement() {
  const [selectedPoll, setSelectedPoll] = useState<number | null>(null)
  const [newProposal, setNewProposal] = useState({ title: "", description: "", category: "" })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "under-review":
        return "bg-yellow-100 text-yellow-800"
      case "approved":
        return "bg-blue-100 text-blue-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      "Public Services": "bg-blue-100 text-blue-800",
      Budget: "bg-green-100 text-green-800",
      Safety: "bg-red-100 text-red-800",
      Recreation: "bg-purple-100 text-purple-800",
      Environment: "bg-emerald-100 text-emerald-800",
      Technology: "bg-orange-100 text-orange-800",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Civic Engagement</h1>
          <p className="text-muted-foreground">Participate in your community's decision-making process</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Polls</CardTitle>
            <Vote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">2 ending soon</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Participation</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">Above average citizen</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proposals Submitted</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">1 approved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Civic Impact Score</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92</div>
            <p className="text-xs text-muted-foreground">Top 10% in your area</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="polls" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="polls">Active Polls</TabsTrigger>
          <TabsTrigger value="petitions">Petitions</TabsTrigger>
          <TabsTrigger value="proposals">Proposals</TabsTrigger>
          <TabsTrigger value="forums">Community Forums</TabsTrigger>
        </TabsList>

        <TabsContent value="polls" className="space-y-4">
          <div className="space-y-4">
            {activePolls.map((poll) => (
              <Card key={poll.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg">{poll.title}</CardTitle>
                      <CardDescription>{poll.description}</CardDescription>
                      <div className="flex items-center gap-2">
                        <Badge className={getCategoryColor(poll.category)}>{poll.category}</Badge>
                        <span className="text-sm text-muted-foreground">
                          Ends: {new Date(poll.endDate).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                    </div>
                    {poll.hasVoted && (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Voted
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {poll.options.map((option, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{option.text}</span>
                          <span className="text-sm text-muted-foreground">
                            {option.votes} votes ({option.percentage}%)
                          </span>
                        </div>
                        <Progress value={option.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm text-muted-foreground">
                      Total votes: {poll.totalVotes.toLocaleString()}
                    </span>
                    {!poll.hasVoted ? (
                      <Button size="sm">
                        <Vote className="mr-2 h-4 w-4" />
                        Vote Now
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" disabled>
                        Already Voted
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="petitions" className="space-y-4">
          <div className="space-y-4">
            {petitions.map((petition) => (
              <Card key={petition.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-lg">{petition.title}</CardTitle>
                      <CardDescription>{petition.description}</CardDescription>
                      <div className="flex items-center gap-2">
                        <Badge className={getCategoryColor(petition.category)}>{petition.category}</Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {petition.daysLeft} days left
                        </span>
                      </div>
                    </div>
                    {petition.signed && (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Signed
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">
                        {petition.signatures.toLocaleString()} / {petition.target.toLocaleString()} signatures
                      </span>
                    </div>
                    <Progress value={(petition.signatures / petition.target) * 100} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {Math.round((petition.signatures / petition.target) * 100)}% of target reached
                    </span>
                    {!petition.signed ? (
                      <Button size="sm">
                        <FileText className="mr-2 h-4 w-4" />
                        Sign Petition
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" disabled>
                        Already Signed
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="proposals" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Community Proposals</h3>
              {proposals.map((proposal) => (
                <Card key={proposal.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-base">{proposal.title}</CardTitle>
                        <CardDescription>
                          By {proposal.author} • {proposal.date}
                        </CardDescription>
                        <Badge className={getCategoryColor(proposal.category)}>{proposal.category}</Badge>
                      </div>
                      <Badge className={getStatusColor(proposal.status)}>{proposal.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm">{proposal.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          {proposal.votes} votes
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          {proposal.comments} comments
                        </span>
                      </div>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Submit New Proposal</CardTitle>
                <CardDescription>Share your ideas to improve the community</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Proposal Title</label>
                  <Input
                    placeholder="Enter your proposal title"
                    value={newProposal.title}
                    onChange={(e) => setNewProposal({ ...newProposal, title: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Describe your proposal in detail"
                    value={newProposal.description}
                    onChange={(e) => setNewProposal({ ...newProposal, description: e.target.value })}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Input
                    placeholder="e.g., Environment, Technology, Safety"
                    value={newProposal.category}
                    onChange={(e) => setNewProposal({ ...newProposal, category: e.target.value })}
                  />
                </div>
                <Button className="w-full">
                  <FileText className="mr-2 h-4 w-4" />
                  Submit Proposal
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="forums" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-base">Local Development</CardTitle>
                <CardDescription>Discuss upcoming development projects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <span>156 discussions</span>
                  <span className="text-muted-foreground">2 new today</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-base">Transportation</CardTitle>
                <CardDescription>Public transport and traffic issues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <span>89 discussions</span>
                  <span className="text-muted-foreground">5 new today</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-base">Environment</CardTitle>
                <CardDescription>Green initiatives and sustainability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <span>234 discussions</span>
                  <span className="text-muted-foreground">1 new today</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
