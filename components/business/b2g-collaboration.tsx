"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Lightbulb, Heart, Building, FileText, Clock, CheckCircle, AlertCircle, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Proposal {
  id: string
  title: string
  type: "csr" | "improvement" | "partnership" | "innovation"
  description: string
  budget: number
  timeline: string
  status: "draft" | "submitted" | "under_review" | "approved" | "rejected"
  submittedDate: Date
  businessName: string
}

export default function B2GCollaboration() {
  const [activeTab, setActiveTab] = useState("submit")
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    description: "",
    budget: "",
    timeline: "",
    category: "",
    impact: "",
    resources: "",
  })
  const { toast } = useToast()

  const proposals: Proposal[] = [
    {
      id: "1",
      title: "Digital Literacy Program for Senior Citizens",
      type: "csr",
      description: "Comprehensive digital literacy training program targeting senior citizens aged 60+ in rural areas.",
      budget: 500000,
      timeline: "6 months",
      status: "approved",
      submittedDate: new Date("2024-01-10"),
      businessName: "TechCorp Solutions",
    },
    {
      id: "2",
      title: "Smart Traffic Management System",
      type: "innovation",
      description: "AI-powered traffic management system to reduce congestion and improve traffic flow.",
      budget: 2500000,
      timeline: "12 months",
      status: "under_review",
      submittedDate: new Date("2024-01-15"),
      businessName: "InnovateTech Pvt Ltd",
    },
    {
      id: "3",
      title: "Public Park Beautification Initiative",
      type: "csr",
      description: "Renovation and beautification of 5 public parks with sustainable landscaping.",
      budget: 750000,
      timeline: "4 months",
      status: "submitted",
      submittedDate: new Date("2024-01-20"),
      businessName: "GreenSpace Industries",
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Simulate form submission
    toast({
      title: "Proposal Submitted Successfully",
      description: "Your proposal has been submitted to the government for review. You will receive updates via email.",
    })

    // Reset form
    setFormData({
      title: "",
      type: "",
      description: "",
      budget: "",
      timeline: "",
      category: "",
      impact: "",
      resources: "",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "under_review":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "submitted":
        return <FileText className="h-4 w-4 text-blue-500" />
      case "rejected":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <FileText className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "under_review":
        return "bg-yellow-100 text-yellow-800"
      case "submitted":
        return "bg-blue-100 text-blue-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "csr":
        return <Heart className="h-4 w-4" />
      case "innovation":
        return <Lightbulb className="h-4 w-4" />
      case "partnership":
        return <Building className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-6 w-6 text-blue-600" />
            Business-to-Government Collaboration Zone
          </CardTitle>
          <p className="text-gray-600">
            Submit CSR initiatives, improvement proposals, and partnership ideas directly to government administrators.
          </p>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="submit">Submit Proposal</TabsTrigger>
          <TabsTrigger value="track">Track Proposals</TabsTrigger>
          <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
        </TabsList>

        <TabsContent value="submit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Submit New Proposal</CardTitle>
              <p className="text-gray-600">
                Share your ideas for CSR initiatives, city improvements, or innovative solutions.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Proposal Title</label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter proposal title"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Proposal Type</label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select proposal type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="csr">CSR Initiative</SelectItem>
                        <SelectItem value="improvement">City Improvement</SelectItem>
                        <SelectItem value="partnership">Public-Private Partnership</SelectItem>
                        <SelectItem value="innovation">Innovation Project</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe your proposal in detail..."
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Estimated Budget (₹)</label>
                    <Input
                      type="number"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="Enter estimated budget"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Timeline</label>
                    <Select
                      value={formData.timeline}
                      onValueChange={(value) => setFormData({ ...formData, timeline: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-3 months">1-3 months</SelectItem>
                        <SelectItem value="3-6 months">3-6 months</SelectItem>
                        <SelectItem value="6-12 months">6-12 months</SelectItem>
                        <SelectItem value="1+ years">1+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Expected Impact</label>
                  <Textarea
                    value={formData.impact}
                    onChange={(e) => setFormData({ ...formData, impact: e.target.value })}
                    placeholder="Describe the expected impact on the community..."
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Resources Required</label>
                  <Textarea
                    value={formData.resources}
                    onChange={(e) => setFormData({ ...formData, resources: e.target.value })}
                    placeholder="List the resources, permissions, or support needed from government..."
                    rows={3}
                  />
                </div>

                <Button type="submit" className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Submit Proposal
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="track" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Submitted Proposals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {proposals.map((proposal) => (
                  <div key={proposal.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(proposal.type)}
                        <h4 className="font-medium">{proposal.title}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(proposal.status)}
                        <Badge className={getStatusColor(proposal.status)}>
                          {proposal.status.replace("_", " ").toUpperCase()}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-3">{proposal.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Budget:</span> ₹{proposal.budget.toLocaleString()}
                      </div>
                      <div>
                        <span className="font-medium">Timeline:</span> {proposal.timeline}
                      </div>
                      <div>
                        <span className="font-medium">Submitted:</span>{" "}
                        {proposal.submittedDate.toLocaleDateString("en-IN")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="opportunities" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Government Collaboration Opportunities</CardTitle>
              <p className="text-gray-600">Current opportunities for business partnerships and CSR initiatives.</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4 bg-blue-50">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                    <h4 className="font-medium">Smart City Infrastructure</h4>
                    <Badge variant="outline">High Priority</Badge>
                  </div>
                  <p className="text-gray-600 mb-3">
                    Seeking technology partners for smart street lighting, waste management, and traffic optimization
                    systems.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Technology</Badge>
                    <Badge variant="secondary">Infrastructure</Badge>
                    <Badge variant="secondary">IoT</Badge>
                  </div>
                </div>

                <div className="border rounded-lg p-4 bg-green-50">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="h-5 w-5 text-green-600" />
                    <h4 className="font-medium">Education & Skill Development</h4>
                    <Badge variant="outline">CSR Opportunity</Badge>
                  </div>
                  <p className="text-gray-600 mb-3">
                    Partner with us to provide digital literacy, vocational training, and skill development programs for
                    underserved communities.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Education</Badge>
                    <Badge variant="secondary">CSR</Badge>
                    <Badge variant="secondary">Community</Badge>
                  </div>
                </div>

                <div className="border rounded-lg p-4 bg-yellow-50">
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-5 w-5 text-yellow-600" />
                    <h4 className="font-medium">Healthcare Infrastructure</h4>
                    <Badge variant="outline">Partnership</Badge>
                  </div>
                  <p className="text-gray-600 mb-3">
                    Collaborate on telemedicine platforms, mobile health units, and healthcare accessibility
                    initiatives.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Healthcare</Badge>
                    <Badge variant="secondary">Technology</Badge>
                    <Badge variant="secondary">Accessibility</Badge>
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
