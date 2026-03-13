"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Users, Phone, Zap } from "lucide-react"

const cityData = [
  { district: "Mumbai", population: 12442373, services: 156, satisfaction: 4.2 },
  { district: "Delhi", population: 11007835, services: 142, satisfaction: 4.0 },
  { district: "Bangalore", population: 8443675, services: 134, satisfaction: 4.3 },
  { district: "Hyderabad", population: 6993262, services: 128, satisfaction: 4.1 },
  { district: "Chennai", population: 4681087, services: 119, satisfaction: 4.0 },
  { district: "Kolkata", population: 4496694, services: 115, satisfaction: 3.9 },
]

const serviceUsage = [
  { month: "Jan", aadhaar: 45000, pan: 32000, passport: 18000, driving: 25000 },
  { month: "Feb", aadhaar: 52000, pan: 38000, passport: 22000, driving: 28000 },
  { month: "Mar", aadhaar: 48000, pan: 35000, passport: 20000, driving: 26000 },
  { month: "Apr", aadhaar: 58000, pan: 42000, passport: 25000, driving: 32000 },
  { month: "May", aadhaar: 62000, pan: 45000, passport: 28000, driving: 35000 },
  { month: "Jun", aadhaar: 55000, pan: 40000, passport: 24000, driving: 30000 },
]

const demographicData = [
  { name: "18-25", value: 28, color: "#FF6B6B" },
  { name: "26-35", value: 35, color: "#4ECDC4" },
  { name: "36-50", value: 25, color: "#45B7D1" },
  { name: "50+", value: 12, color: "#96CEB4" },
]

export function CityAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">City Analytics Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive insights across Indian cities and districts</p>
        </div>
        <Button>
          <TrendingUp className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Citizens</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.38B</div>
            <p className="text-xs text-muted-foreground">+2.1% from last year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">847</div>
            <p className="text-xs text-muted-foreground">Across all districts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Digital Adoption</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78.2%</div>
            <p className="text-xs text-muted-foreground">+12.5% this quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Satisfaction</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.1/5</div>
            <p className="text-xs text-muted-foreground">+0.3 from last month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="districts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="districts">District Performance</TabsTrigger>
          <TabsTrigger value="services">Service Usage</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
        </TabsList>

        <TabsContent value="districts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Districts</CardTitle>
              <CardDescription>Population, services, and satisfaction metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={cityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="district" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="services" fill="#FF6B35" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Government Service Usage Trends</CardTitle>
              <CardDescription>Monthly service requests across major categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={serviceUsage}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="aadhaar" stroke="#FF6B35" name="Aadhaar" />
                  <Line type="monotone" dataKey="pan" stroke="#4ECDC4" name="PAN" />
                  <Line type="monotone" dataKey="passport" stroke="#45B7D1" name="Passport" />
                  <Line type="monotone" dataKey="driving" stroke="#96CEB4" name="Driving License" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Demographics</CardTitle>
              <CardDescription>Age distribution of platform users</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={demographicData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {demographicData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
