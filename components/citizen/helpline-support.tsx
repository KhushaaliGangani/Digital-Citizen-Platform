"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Phone, MessageSquare, Clock, AlertCircle, CheckCircle, Search } from "lucide-react"
import { useState } from "react"

const emergencyNumbers = [
  {
    service: "Police",
    number: "100",
    description: "Emergency police assistance",
    available: "24/7",
    category: "Emergency",
  },
  {
    service: "Fire Brigade",
    number: "101",
    description: "Fire emergency and rescue",
    available: "24/7",
    category: "Emergency",
  },
  {
    service: "Ambulance",
    number: "108",
    description: "Medical emergency services",
    available: "24/7",
    category: "Emergency",
  },
  {
    service: "Disaster Management",
    number: "1078",
    description: "Natural disaster helpline",
    available: "24/7",
    category: "Emergency",
  },
]

const governmentHelplines = [
  {
    service: "Digital India Helpline",
    number: "1800-233-1555",
    description: "Digital services support",
    available: "9 AM - 6 PM",
    category: "Digital Services",
  },
  {
    service: "PMGDISHA Support",
    number: "1800-3000-3468",
    description: "Digital literacy training",
    available: "24/7",
    category: "Digital Services",
  },
  {
    service: "Aadhaar Helpline",
    number: "1947",
    description: "Aadhaar card related queries",
    available: "24/7",
    category: "Government Services",
  },
  {
    service: "PAN Card Helpline",
    number: "1800-180-1961",
    description: "PAN card services",
    available: "9 AM - 6 PM",
    category: "Government Services",
  },
  {
    service: "Passport Seva",
    number: "1800-258-1800",
    description: "Passport related services",
    available: "8 AM - 8 PM",
    category: "Government Services",
  },
  {
    service: "Income Tax Helpline",
    number: "1800-103-0025",
    description: "Tax related queries",
    available: "9 AM - 6 PM",
    category: "Government Services",
  },
]

const specializedHelplines = [
  {
    service: "Women Helpline",
    number: "1091",
    description: "Women in distress",
    available: "24/7",
    category: "Social Support",
  },
  {
    service: "Child Helpline",
    number: "1098",
    description: "Child protection services",
    available: "24/7",
    category: "Social Support",
  },
  {
    service: "Senior Citizen Helpline",
    number: "14567",
    description: "Elderly care and support",
    available: "24/7",
    category: "Social Support",
  },
  {
    service: "Mental Health Helpline",
    number: "1800-599-0019",
    description: "Mental health support",
    available: "24/7",
    category: "Health",
  },
  {
    service: "Cyber Crime Helpline",
    number: "1930",
    description: "Report cyber crimes",
    available: "24/7",
    category: "Security",
  },
  {
    service: "Tourist Helpline",
    number: "1363",
    description: "Tourist assistance",
    available: "24/7",
    category: "Tourism",
  },
]

const supportTickets = [
  {
    id: "TKT001",
    subject: "Unable to access Aadhaar services",
    category: "Government Services",
    status: "Open",
    priority: "High",
    created: "2024-10-20",
    lastUpdate: "2024-10-21",
  },
  {
    id: "TKT002",
    subject: "Digital literacy course enrollment issue",
    category: "Digital Services",
    status: "In Progress",
    priority: "Medium",
    created: "2024-10-18",
    lastUpdate: "2024-10-20",
  },
  {
    id: "TKT003",
    subject: "UPI payment failure",
    category: "Payment Issues",
    status: "Resolved",
    priority: "High",
    created: "2024-10-15",
    lastUpdate: "2024-10-16",
  },
]

export function HelplineSupport() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [newTicket, setNewTicket] = useState({ subject: "", category: "", description: "" })

  const allHelplines = [...emergencyNumbers, ...governmentHelplines, ...specializedHelplines]
  const categories = [
    "All",
    "Emergency",
    "Government Services",
    "Digital Services",
    "Social Support",
    "Health",
    "Security",
    "Tourism",
  ]

  const filteredHelplines = allHelplines.filter((helpline) => {
    const matchesSearch =
      helpline.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      helpline.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || helpline.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-red-100 text-red-800"
      case "In Progress":
        return "bg-yellow-100 text-yellow-800"
      case "Resolved":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Emergency: "bg-red-100 text-red-800",
      "Government Services": "bg-blue-100 text-blue-800",
      "Digital Services": "bg-purple-100 text-purple-800",
      "Social Support": "bg-green-100 text-green-800",
      Health: "bg-pink-100 text-pink-800",
      Security: "bg-orange-100 text-orange-800",
      Tourism: "bg-teal-100 text-teal-800",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Helpline & Support</h1>
          <p className="text-muted-foreground">Get help and support for all government and civic services</p>
        </div>
      </div>

      <Tabs defaultValue="helplines" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="helplines">Helpline Numbers</TabsTrigger>
          <TabsTrigger value="support">Support Tickets</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="chat">Live Chat</TabsTrigger>
        </TabsList>

        <TabsContent value="helplines" className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search helplines..."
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

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredHelplines.map((helpline, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{helpline.service}</CardTitle>
                      <CardDescription>{helpline.description}</CardDescription>
                    </div>
                    <Badge className={getCategoryColor(helpline.category)}>{helpline.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{helpline.number}</div>
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{helpline.available}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1" size="sm">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Now
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      SMS
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="support" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Your Support Tickets</h3>
              {supportTickets.map((ticket) => (
                <Card key={ticket.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-base">{ticket.subject}</CardTitle>
                        <CardDescription>Ticket ID: {ticket.id}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                        <Badge className={getPriorityColor(ticket.priority)}>{ticket.priority}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Created: {ticket.created}</span>
                      <span>Updated: {ticket.lastUpdate}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Create Support Ticket</CardTitle>
                <CardDescription>Need help? Submit a support request</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subject</label>
                  <Input
                    placeholder="Brief description of your issue"
                    value={newTicket.subject}
                    onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Input
                    placeholder="e.g., Government Services, Digital Services"
                    value={newTicket.category}
                    onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    placeholder="Detailed description of your issue"
                    value={newTicket.description}
                    onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                    rows={4}
                  />
                </div>
                <Button className="w-full">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Submit Ticket
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="faq" className="space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Frequently Asked Questions</h3>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">How do I apply for Aadhaar card?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  You can apply for Aadhaar card online through the UIDAI website or visit the nearest Aadhaar
                  enrollment center. Required documents include proof of identity and address.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">How to register for PMGDISHA digital literacy program?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Visit the PMGDISHA portal or nearest Common Service Center (CSC) to register. The program is free for
                  rural citizens and provides basic digital literacy training.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">What should I do if my UPI payment fails?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Check your internet connection, verify bank account balance, and ensure the UPI app is updated. If the
                  issue persists, contact your bank's customer service or call the UPI helpline.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">How to report a cyber crime?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Report cyber crimes through the National Cyber Crime Reporting Portal or call 1930. Provide all
                  relevant details including screenshots, transaction IDs, and communication records.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="chat" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Live Chat Support
              </CardTitle>
              <CardDescription>Chat with our support team for immediate assistance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4 min-h-[300px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <MessageSquare className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Start a conversation</h4>
                    <p className="text-sm text-muted-foreground">Our support team is available 24/7 to help you</p>
                  </div>
                  <Button>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Start Chat
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-4 border rounded-lg">
                  <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-medium">24/7 Support</h4>
                  <p className="text-sm text-muted-foreground">Available round the clock</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Phone className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-medium">Multi-language</h4>
                  <p className="text-sm text-muted-foreground">Support in 12 Indian languages</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <AlertCircle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <h4 className="font-medium">Expert Help</h4>
                  <p className="text-sm text-muted-foreground">Trained government service experts</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
