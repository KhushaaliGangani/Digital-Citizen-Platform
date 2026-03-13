"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, CreditCard, Car, Home, Search, Download, Clock, CheckCircle, AlertCircle } from "lucide-react"

export function GovernmentServices() {
  const serviceCategories = [
    {
      id: "documents",
      title: "Documents & Certificates",
      icon: FileText,
      services: [
        { name: "Birth Certificate", fee: "$25", processing: "3-5 days", online: true },
        { name: "Marriage Certificate", fee: "$30", processing: "5-7 days", online: true },
        { name: "Death Certificate", fee: "$25", processing: "3-5 days", online: false },
        { name: "Property Deed Copy", fee: "$15", processing: "1-2 days", online: true },
      ],
    },
    {
      id: "licenses",
      title: "Licenses & Permits",
      icon: Car,
      services: [
        { name: "Driver's License Renewal", fee: "$45", processing: "Same day", online: true },
        { name: "Business License", fee: "$150", processing: "10-14 days", online: true },
        { name: "Building Permit", fee: "$200+", processing: "15-30 days", online: false },
        { name: "Parking Permit", fee: "$25", processing: "1-2 days", online: true },
      ],
    },
    {
      id: "utilities",
      title: "Utilities & Bills",
      icon: CreditCard,
      services: [
        { name: "Water Bill Payment", fee: "Variable", processing: "Instant", online: true },
        { name: "Property Tax Payment", fee: "Variable", processing: "Instant", online: true },
        { name: "Waste Management", fee: "$35/month", processing: "Instant", online: true },
        { name: "Electricity Bill", fee: "Variable", processing: "Instant", online: true },
      ],
    },
    {
      id: "housing",
      title: "Housing & Property",
      icon: Home,
      services: [
        { name: "Property Assessment", fee: "$50", processing: "7-10 days", online: false },
        { name: "Zoning Information", fee: "Free", processing: "Instant", online: true },
        { name: "Code Violation Report", fee: "Free", processing: "1-3 days", online: true },
        { name: "Property Records", fee: "$10", processing: "Instant", online: true },
      ],
    },
  ]

  const recentApplications = [
    {
      id: "APP001",
      service: "Business License Renewal",
      status: "approved",
      submitted: "2024-12-01",
      fee: "$150.00",
    },
    {
      id: "APP002",
      service: "Parking Permit",
      status: "processing",
      submitted: "2024-12-05",
      fee: "$25.00",
    },
    {
      id: "APP003",
      service: "Birth Certificate",
      status: "pending",
      submitted: "2024-12-08",
      fee: "$25.00",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "processing":
        return <Clock className="h-4 w-4 text-blue-600" />
      case "pending":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Government Services</h1>
          <p className="text-muted-foreground">Access digital government services and track your applications</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search services..." className="pl-10 w-64" />
          </div>
        </div>
      </div>

      <Tabs defaultValue="services" className="space-y-6">
        <TabsList>
          <TabsTrigger value="services">All Services</TabsTrigger>
          <TabsTrigger value="applications">My Applications</TabsTrigger>
          <TabsTrigger value="payments">Payment History</TabsTrigger>
        </TabsList>

        <TabsContent value="services" className="space-y-6">
          {serviceCategories.map((category) => (
            <Card key={category.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <category.icon className="h-5 w-5" />
                  {category.title}
                </CardTitle>
                <CardDescription>Available services in this category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.services.map((service, index) => (
                    <div key={index} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-medium">{service.name}</h4>
                        {service.online && <Badge variant="secondary">Online Available</Badge>}
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Fee:</span>
                          <span className="font-medium">{service.fee}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Processing:</span>
                          <span className="font-medium">{service.processing}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button size="sm" className="flex-1" disabled={!service.online}>
                          {service.online ? "Apply Online" : "Visit Office"}
                        </Button>
                        <Button size="sm" variant="outline">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="applications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>My Applications</CardTitle>
              <CardDescription>Track the status of your submitted applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      {getStatusIcon(app.status)}
                      <div>
                        <h4 className="font-medium">{app.service}</h4>
                        <p className="text-sm text-muted-foreground">Application ID: {app.id}</p>
                        <p className="text-sm text-muted-foreground">Submitted: {app.submitted}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                      <p className="text-sm font-medium mt-1">{app.fee}</p>
                      <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>Your recent government service payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <div>
                      <h4 className="font-medium">Property Tax Payment</h4>
                      <p className="text-sm text-muted-foreground">Payment ID: PAY001</p>
                      <p className="text-sm text-muted-foreground">Date: 2024-12-01</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$1,245.00</p>
                    <Badge className="bg-green-100 text-green-800">Paid</Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <div>
                      <h4 className="font-medium">Water Bill</h4>
                      <p className="text-sm text-muted-foreground">Payment ID: PAY002</p>
                      <p className="text-sm text-muted-foreground">Date: 2024-11-28</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$89.50</p>
                    <Badge className="bg-green-100 text-green-800">Paid</Badge>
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
