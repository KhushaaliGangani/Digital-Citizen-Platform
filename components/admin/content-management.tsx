"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, Eye, Edit, Trash2, CheckCircle, XCircle, Flag, Plus } from "lucide-react"

export function ContentManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const contentItems = [
    {
      id: "1",
      title: "City Council Meeting - December 2024",
      type: "event",
      category: "government",
      status: "published",
      author: "City Administrator",
      createdAt: "2024-12-01",
      views: 1247,
      reports: 0,
    },
    {
      id: "2",
      title: "New Parking Regulations Downtown",
      type: "announcement",
      category: "transportation",
      status: "draft",
      author: "Traffic Department",
      createdAt: "2024-12-05",
      views: 0,
      reports: 0,
    },
    {
      id: "3",
      title: "Community Clean-up Day",
      type: "event",
      category: "community",
      status: "published",
      author: "Parks Department",
      createdAt: "2024-11-28",
      views: 856,
      reports: 2,
    },
    {
      id: "4",
      title: "Holiday Market Registration Open",
      type: "announcement",
      category: "business",
      status: "published",
      author: "Economic Development",
      createdAt: "2024-11-25",
      views: 2134,
      reports: 0,
    },
  ]

  const reportedContent = [
    {
      id: "1",
      title: "Inappropriate Business Review",
      type: "review",
      reportedBy: "Mario's Italian Kitchen",
      reason: "Inappropriate language",
      reportedAt: "2024-12-08",
      status: "pending",
      content: "This place is terrible and the staff are rude...",
    },
    {
      id: "2",
      title: "Spam Event Listing",
      type: "event",
      reportedBy: "Multiple Users",
      reason: "Spam/Promotional",
      reportedAt: "2024-12-07",
      status: "under_review",
      content: "Win $1000 cash prize! Click here now...",
    },
    {
      id: "3",
      title: "False Business Information",
      type: "business_listing",
      reportedBy: "Citizen User",
      reason: "Misleading information",
      reportedAt: "2024-12-06",
      status: "resolved",
      content: "Business claims 24/7 hours but is actually closed...",
    },
  ]

  const announcements = [
    {
      id: "1",
      title: "Platform Maintenance Scheduled",
      content: "The platform will undergo maintenance on December 15th from 2:00 AM to 4:00 AM EST.",
      priority: "high",
      targetAudience: "all",
      scheduledFor: "2024-12-15",
      status: "scheduled",
    },
    {
      id: "2",
      title: "New Features Available",
      content: "We've added new civic engagement tools including polls and community forums.",
      priority: "medium",
      targetAudience: "citizens",
      scheduledFor: "2024-12-10",
      status: "published",
    },
  ]

  const filteredContent = contentItems.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "published":
        return "default"
      case "draft":
        return "secondary"
      case "pending":
        return "outline"
      case "under_review":
        return "destructive"
      case "resolved":
        return "default"
      default:
        return "outline"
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Content Management</h1>
          <p className="text-muted-foreground">Manage platform content, announcements, and moderation</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Content
        </Button>
      </div>

      <Tabs defaultValue="content" className="space-y-6">
        <TabsList>
          <TabsTrigger value="content">All Content</TabsTrigger>
          <TabsTrigger value="reported">Reported Content</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="moderation">Moderation Queue</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search content..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="government">Government</SelectItem>
                    <SelectItem value="community">Community</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                    <SelectItem value="transportation">Transportation</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Content Table */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Content</CardTitle>
              <CardDescription>Manage events, announcements, and other platform content</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Reports</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContent.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <span className="font-medium">{item.title}</span>
                          <p className="text-xs text-muted-foreground">{item.createdAt}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {item.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="capitalize">{item.category}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(item.status)} className="capitalize">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{item.author}</TableCell>
                      <TableCell>{item.views.toLocaleString()}</TableCell>
                      <TableCell>
                        {item.reports > 0 ? (
                          <Badge variant="destructive" className="text-xs">
                            {item.reports}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">0</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reported" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Reported Content</CardTitle>
              <CardDescription>Content that has been flagged by users for review</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportedContent.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{item.title}</h4>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>Reported by: {item.reportedBy}</span>
                          <span>Reason: {item.reason}</span>
                          <span>Date: {item.reportedAt}</span>
                        </div>
                      </div>
                      <Badge variant={getStatusBadgeVariant(item.status)} className="capitalize">
                        {item.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="bg-gray-50 rounded p-3 mb-3">
                      <p className="text-sm">{item.content}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <XCircle className="mr-2 h-4 w-4" />
                        Dismiss
                      </Button>
                      <Button size="sm" variant="destructive">
                        <Flag className="mr-2 h-4 w-4" />
                        Take Action
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Announcements</CardTitle>
              <CardDescription>Create and manage platform-wide announcements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{announcement.title}</h4>
                        <div className="flex items-center gap-4 mt-1">
                          <Badge className={getPriorityColor(announcement.priority)}>
                            {announcement.priority} priority
                          </Badge>
                          <Badge variant="outline">{announcement.targetAudience}</Badge>
                          <span className="text-sm text-muted-foreground">Scheduled: {announcement.scheduledFor}</span>
                        </div>
                      </div>
                      <Badge variant={getStatusBadgeVariant(announcement.status)}>{announcement.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{announcement.content}</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </Button>
                      {announcement.status === "scheduled" && (
                        <Button size="sm">
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Publish Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4">
                <Plus className="mr-2 h-4 w-4" />
                Create New Announcement
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="moderation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Moderation Queue</CardTitle>
              <CardDescription>Content awaiting moderation approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">All Clear!</h3>
                <p className="text-muted-foreground">No content currently awaiting moderation.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
