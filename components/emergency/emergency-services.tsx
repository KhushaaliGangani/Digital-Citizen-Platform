"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Phone,
  MapPin,
  AlertTriangle,
  Shield,
  Heart,
  Flame,
  Users,
  Clock,
  Navigation,
  Search,
  Star,
} from "lucide-react"

export function EmergencyServices() {
  const [emergencyType, setEmergencyType] = useState("")
  const [location, setLocation] = useState("")

  const emergencyNumbers = [
    {
      service: "Police",
      number: "100",
      icon: Shield,
      color: "bg-blue-500",
      description: "For crimes, accidents, and law enforcement",
    },
    {
      service: "Fire Brigade",
      number: "101",
      icon: Flame,
      color: "bg-red-500",
      description: "For fire emergencies and rescue operations",
    },
    {
      service: "Ambulance",
      number: "108",
      icon: Heart,
      color: "bg-green-500",
      description: "For medical emergencies and health services",
    },
    {
      service: "Disaster Management",
      number: "1078",
      icon: AlertTriangle,
      color: "bg-orange-500",
      description: "For natural disasters and emergency coordination",
    },
    {
      service: "Women Helpline",
      number: "1091",
      icon: Users,
      color: "bg-purple-500",
      description: "24x7 helpline for women in distress",
    },
    {
      service: "Child Helpline",
      number: "1098",
      icon: Heart,
      color: "bg-pink-500",
      description: "For child protection and welfare services",
    },
  ]

  const nearbyServices = [
    {
      name: "City General Hospital",
      type: "Hospital",
      distance: "0.8 km",
      rating: 4.2,
      phone: "+91-11-2345-6789",
      address: "MG Road, Central Delhi",
      available24x7: true,
    },
    {
      name: "Central Police Station",
      type: "Police Station",
      distance: "1.2 km",
      rating: 4.0,
      phone: "+91-11-2345-6790",
      address: "Connaught Place, New Delhi",
      available24x7: true,
    },
    {
      name: "Fire Station - Zone 3",
      type: "Fire Station",
      distance: "2.1 km",
      rating: 4.5,
      phone: "+91-11-2345-6791",
      address: "Karol Bagh, New Delhi",
      available24x7: true,
    },
    {
      name: "Apollo Pharmacy",
      type: "Pharmacy",
      distance: "0.3 km",
      rating: 4.3,
      phone: "+91-11-2345-6792",
      address: "Khan Market, New Delhi",
      available24x7: true,
    },
  ]

  const recentAlerts = [
    {
      id: "1",
      type: "Traffic Alert",
      message: "Heavy traffic on Ring Road due to VIP movement. Use alternate routes.",
      time: "2 hours ago",
      severity: "medium",
      location: "Ring Road, Delhi",
    },
    {
      id: "2",
      type: "Weather Alert",
      message: "Heavy rainfall expected in Delhi-NCR. Avoid waterlogged areas.",
      time: "4 hours ago",
      severity: "high",
      location: "Delhi-NCR",
    },
    {
      id: "3",
      type: "Health Alert",
      message: "Dengue cases reported in South Delhi. Take preventive measures.",
      time: "1 day ago",
      severity: "medium",
      location: "South Delhi",
    },
  ]

  const handleEmergencyCall = (number: string, service: string) => {
    // In a real app, this would initiate a call
    if (confirm(`Call ${service} at ${number}?`)) {
      window.open(`tel:${number}`)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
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
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Emergency Services</h1>
        <p className="opacity-90">
          Quick access to emergency services, helplines, and safety information. In case of emergency, call immediately.
        </p>
      </div>

      <Tabs defaultValue="emergency" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="emergency">Emergency Numbers</TabsTrigger>
          <TabsTrigger value="nearby">Nearby Services</TabsTrigger>
          <TabsTrigger value="alerts">Safety Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="emergency" className="space-y-6">
          {/* Emergency Numbers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {emergencyNumbers.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-full ${service.color} text-white`}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{service.service}</h3>
                      <p className="text-2xl font-bold text-primary">{service.number}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  <Button
                    onClick={() => handleEmergencyCall(service.number, service.service)}
                    className="w-full"
                    variant="outline"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Emergency Report */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Report Emergency
              </CardTitle>
              <CardDescription>Quickly report an emergency situation to relevant authorities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Emergency Type</label>
                  <Input
                    placeholder="e.g., Fire, Accident, Medical Emergency"
                    value={emergencyType}
                    onChange={(e) => setEmergencyType(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  <Input
                    placeholder="Enter location or use GPS"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1 bg-red-600 hover:bg-red-700">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Report Emergency
                </Button>
                <Button variant="outline">
                  <Navigation className="mr-2 h-4 w-4" />
                  Use GPS
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="nearby" className="space-y-6">
          {/* Nearby Services */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Nearby Emergency Services
              </CardTitle>
              <CardDescription>Find hospitals, police stations, and other emergency services near you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Input placeholder="Search by service type or location" className="flex-1" />
                <Button variant="outline">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                {nearbyServices.map((service, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium">{service.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {service.type} • {service.distance}
                        </p>
                        <p className="text-sm text-muted-foreground">{service.address}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {service.available24x7 && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            24x7
                          </Badge>
                        )}
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{service.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleEmergencyCall(service.phone, service.name)}>
                        <Phone className="mr-2 h-3 w-3" />
                        Call
                      </Button>
                      <Button size="sm" variant="outline">
                        <Navigation className="mr-2 h-3 w-3" />
                        Directions
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          {/* Safety Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Safety Alerts
              </CardTitle>
              <CardDescription>
                Stay informed about safety alerts, traffic updates, and emergency notifications in your area
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium">{alert.type}</h4>
                        <p className="text-sm text-muted-foreground">
                          {alert.location} • {alert.time}
                        </p>
                      </div>
                      <Badge className={getSeverityColor(alert.severity)}>{alert.severity.toUpperCase()}</Badge>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Emergency Preparedness */}
          <Card>
            <CardHeader>
              <CardTitle>Emergency Preparedness Tips</CardTitle>
              <CardDescription>Stay prepared for emergencies with these essential tips</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Natural Disasters</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Keep emergency kit ready</li>
                    <li>• Know evacuation routes</li>
                    <li>• Stay informed via official channels</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Medical Emergencies</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Learn basic first aid</li>
                    <li>• Keep medical records handy</li>
                    <li>• Know nearest hospital location</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
