"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  Building2,
  Shield,
  Search,
  MoreHorizontal,
  UserCheck,
  UserX,
  Mail,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react"

export function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const users = [
    {
      id: "1",
      name: "John Citizen",
      email: "john.citizen@email.com",
      role: "citizen",
      status: "active",
      verified: true,
      joinDate: "2024-01-15",
      lastActive: "2024-12-08",
      avatar: "/placeholder.svg",
      servicesUsed: 12,
      civicScore: 85,
    },
    {
      id: "2",
      name: "Sarah Business Owner",
      email: "sarah.business@email.com",
      role: "business",
      status: "active",
      verified: true,
      joinDate: "2024-02-01",
      lastActive: "2024-12-07",
      avatar: "/placeholder.svg",
      servicesUsed: 8,
      businessName: "TechFix Solutions",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike.johnson@email.com",
      role: "citizen",
      status: "pending",
      verified: false,
      joinDate: "2024-12-05",
      lastActive: "2024-12-08",
      avatar: "/placeholder.svg",
      servicesUsed: 2,
      civicScore: 45,
    },
    {
      id: "4",
      name: "Emily Davis",
      email: "emily.davis@email.com",
      role: "citizen",
      status: "suspended",
      verified: true,
      joinDate: "2024-03-10",
      lastActive: "2024-11-28",
      avatar: "/placeholder.svg",
      servicesUsed: 15,
      civicScore: 92,
    },
    {
      id: "5",
      name: "Green Valley Pharmacy",
      email: "info@greenvalley.com",
      role: "business",
      status: "active",
      verified: true,
      joinDate: "2024-01-20",
      lastActive: "2024-12-08",
      avatar: "/placeholder.svg",
      servicesUsed: 6,
      businessName: "Green Valley Pharmacy",
    },
  ]

  const recentRegistrations = [
    {
      id: "1",
      name: "Alex Thompson",
      email: "alex.thompson@email.com",
      role: "citizen",
      registeredAt: "2024-12-08 14:30",
      status: "pending_verification",
    },
    {
      id: "2",
      name: "Coffee Corner Cafe",
      email: "info@coffeecorner.com",
      role: "business",
      registeredAt: "2024-12-08 11:15",
      status: "pending_approval",
    },
    {
      id: "3",
      name: "Lisa Rodriguez",
      email: "lisa.rodriguez@email.com",
      role: "citizen",
      registeredAt: "2024-12-07 16:45",
      status: "verified",
    },
  ]

  const suspendedUsers = [
    {
      id: "1",
      name: "Robert Wilson",
      email: "robert.wilson@email.com",
      role: "citizen",
      reason: "Inappropriate content",
      suspendedAt: "2024-12-01",
      suspendedBy: "Admin",
    },
    {
      id: "2",
      name: "Fake Business LLC",
      email: "fake@business.com",
      role: "business",
      reason: "Fraudulent information",
      suspendedAt: "2024-11-28",
      suspendedBy: "Admin",
    },
  ]

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = selectedRole === "all" || user.role === selectedRole
    const matchesStatus = selectedStatus === "all" || user.status === selectedStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "admin":
        return "destructive"
      case "business":
        return "secondary"
      default:
        return "default"
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "pending":
        return "secondary"
      case "suspended":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending_verification":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "pending_approval":
        return <AlertTriangle className="h-4 w-4 text-orange-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-muted-foreground">Manage citizens, businesses, and platform users</p>
        </div>
        <Button>
          <Users className="mr-2 h-4 w-4" />
          Export Users
        </Button>
      </div>

      <Tabs defaultValue="all-users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all-users">All Users</TabsTrigger>
          <TabsTrigger value="recent">Recent Registrations</TabsTrigger>
          <TabsTrigger value="suspended">Suspended Users</TabsTrigger>
          <TabsTrigger value="analytics">User Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="all-users" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="citizen">Citizens</SelectItem>
                    <SelectItem value="business">Businesses</SelectItem>
                    <SelectItem value="admin">Administrators</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Users</CardTitle>
              <CardDescription>Manage and monitor all platform users</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Services Used</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                            <AvatarFallback>
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{user.name}</span>
                              {user.verified && <CheckCircle className="h-4 w-4 text-green-600" />}
                            </div>
                            <span className="text-sm text-muted-foreground">{user.email}</span>
                            {user.role === "business" && user.businessName && (
                              <span className="text-xs text-muted-foreground block">{user.businessName}</span>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRoleBadgeVariant(user.role)}>
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(user.status)}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>{user.joinDate}</TableCell>
                      <TableCell>{user.lastActive}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span>{user.servicesUsed}</span>
                          {user.role === "citizen" && user.civicScore && (
                            <Badge variant="outline" className="text-xs">
                              Civic: {user.civicScore}
                            </Badge>
                          )}
                        </div>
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
                              <UserCheck className="mr-2 h-4 w-4" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="mr-2 h-4 w-4" />
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {user.status === "active" ? (
                              <DropdownMenuItem className="text-red-600">
                                <UserX className="mr-2 h-4 w-4" />
                                Suspend User
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem className="text-green-600">
                                <UserCheck className="mr-2 h-4 w-4" />
                                Activate User
                              </DropdownMenuItem>
                            )}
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

        <TabsContent value="recent" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Registrations</CardTitle>
              <CardDescription>New users who recently joined the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRegistrations.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      {getStatusIcon(user.status)}
                      <div>
                        <h4 className="font-medium">{user.name}</h4>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={getRoleBadgeVariant(user.role)} className="text-xs">
                            {user.role}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{user.registeredAt}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {user.status === "pending_approval" && (
                        <>
                          <Button size="sm" variant="outline" className="bg-transparent">
                            Reject
                          </Button>
                          <Button size="sm">Approve</Button>
                        </>
                      )}
                      {user.status === "pending_verification" && (
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Send Verification
                        </Button>
                      )}
                      {user.status === "verified" && (
                        <Badge variant="default" className="text-xs">
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suspended" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Suspended Users</CardTitle>
              <CardDescription>Users who have been suspended from the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {suspendedUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 border rounded-lg bg-red-50 border-red-200"
                  >
                    <div>
                      <h4 className="font-medium">{user.name}</h4>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                        <span>Reason: {user.reason}</span>
                        <span>Suspended: {user.suspendedAt}</span>
                        <span>By: {user.suspendedBy}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        Review Case
                      </Button>
                      <Button size="sm">Reinstate</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Total Citizens
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24,847</div>
                <p className="text-xs text-muted-foreground">+3.2% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Active Businesses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">+5.8% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Administrators
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">No change</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
