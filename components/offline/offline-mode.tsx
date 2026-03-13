"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wifi, WifiOff, Smartphone, MessageSquare, Phone, Download, Send as Sync } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface OfflineService {
  id: string
  name: string
  smsCode: string
  ussdCode: string
  description: string
  category: "government" | "emergency" | "utility" | "transport"
}

export default function OfflineMode() {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const offlineServices: OfflineService[] = [
    {
      id: "1",
      name: "Aadhaar Status Check",
      smsCode: "UIDAI STATUS <EID>",
      ussdCode: "*99*99*1#",
      description: "Check Aadhaar card application status",
      category: "government",
    },
    {
      id: "2",
      name: "PAN Status Check",
      smsCode: "NSDLPAN <Application Number>",
      ussdCode: "*99*99*2#",
      description: "Check PAN card application status",
      category: "government",
    },
    {
      id: "3",
      name: "Emergency Services",
      smsCode: "EMERGENCY <Location>",
      ussdCode: "*108#",
      description: "Request emergency assistance",
      category: "emergency",
    },
    {
      id: "4",
      name: "Electricity Bill",
      smsCode: "BILL <Consumer Number>",
      ussdCode: "*99*99*3#",
      description: "Check electricity bill amount",
      category: "utility",
    },
    {
      id: "5",
      name: "Water Bill",
      smsCode: "WATER <Consumer Number>",
      ussdCode: "*99*99*4#",
      description: "Check water bill amount",
      category: "utility",
    },
    {
      id: "6",
      name: "Bus Timings",
      smsCode: "BUS <Route Number>",
      ussdCode: "*99*99*5#",
      description: "Get bus timings and routes",
      category: "transport",
    },
  ]

  const emergencyNumbers = [
    { service: "Police", number: "100", description: "Police Emergency" },
    { service: "Fire", number: "101", description: "Fire Emergency" },
    { service: "Ambulance", number: "108", description: "Medical Emergency" },
    { service: "Disaster", number: "1078", description: "Disaster Management" },
    { service: "Women Helpline", number: "1091", description: "Women in Distress" },
    { service: "Child Helpline", number: "1098", description: "Child in Need" },
  ]

  const handleSMSService = (service: OfflineService) => {
    if (!phoneNumber) {
      toast({
        title: "Phone Number Required",
        description: "Please enter your phone number to use SMS services",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "SMS Instructions",
      description: `Send "${service.smsCode}" to 51969 from ${phoneNumber}`,
    })
  }

  const handleUSSDService = (service: OfflineService) => {
    toast({
      title: "USSD Instructions",
      description: `Dial ${service.ussdCode} from your phone`,
    })
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "government":
        return "bg-blue-100 text-blue-800"
      case "emergency":
        return "bg-red-100 text-red-800"
      case "utility":
        return "bg-green-100 text-green-800"
      case "transport":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Connection Status */}
      <Card className={isOnline ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isOnline ? <Wifi className="h-5 w-5 text-green-600" /> : <WifiOff className="h-5 w-5 text-red-600" />}
              <span className={`font-medium ${isOnline ? "text-green-800" : "text-red-800"}`}>
                {isOnline ? "Online Mode" : "Offline Mode"}
              </span>
            </div>
            <Badge variant={isOnline ? "default" : "destructive"}>{isOnline ? "Connected" : "No Internet"}</Badge>
          </div>
          {!isOnline && (
            <p className="text-red-700 text-sm mt-2">
              You can still access essential services using SMS and USSD codes below.
            </p>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="sms" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="sms">SMS Services</TabsTrigger>
          <TabsTrigger value="ussd">USSD Codes</TabsTrigger>
          <TabsTrigger value="emergency">Emergency Numbers</TabsTrigger>
        </TabsList>

        <TabsContent value="sms" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-6 w-6 text-blue-600" />
                SMS-Based Services
              </CardTitle>
              <p className="text-gray-600">Access government services via SMS when internet is not available.</p>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Your Phone Number</label>
                <Input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter your 10-digit mobile number"
                  className="max-w-md"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {offlineServices.map((service) => (
                  <div key={service.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium">{service.name}</h4>
                      <Badge className={getCategoryColor(service.category)}>{service.category}</Badge>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                    <div className="bg-gray-50 p-2 rounded text-sm font-mono mb-3">SMS: {service.smsCode} to 51969</div>
                    <Button onClick={() => handleSMSService(service)} size="sm" className="w-full">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Get SMS Instructions
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ussd" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-6 w-6 text-green-600" />
                USSD Codes
              </CardTitle>
              <p className="text-gray-600">Quick access to services using USSD codes on any mobile phone.</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {offlineServices.map((service) => (
                  <div key={service.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium">{service.name}</h4>
                      <Badge className={getCategoryColor(service.category)}>{service.category}</Badge>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                    <div className="bg-gray-50 p-2 rounded text-sm font-mono mb-3">Dial: {service.ussdCode}</div>
                    <Button onClick={() => handleUSSDService(service)} size="sm" className="w-full" variant="outline">
                      <Phone className="h-4 w-4 mr-2" />
                      Get Dial Instructions
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="emergency" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-6 w-6 text-red-600" />
                Emergency Contact Numbers
              </CardTitle>
              <p className="text-gray-600">Important emergency numbers that work without internet connection.</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {emergencyNumbers.map((emergency, index) => (
                  <div key={index} className="border rounded-lg p-4 bg-red-50 border-red-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-red-800">{emergency.service}</h4>
                      <Badge variant="destructive">{emergency.number}</Badge>
                    </div>
                    <p className="text-red-700 text-sm mb-3">{emergency.description}</p>
                    <Button
                      onClick={() => window.open(`tel:${emergency.number}`)}
                      size="sm"
                      className="w-full bg-red-600 hover:bg-red-700"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Call {emergency.number}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Offline Data Sync */}
      {isOnline && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-6 w-6 text-blue-600" />
              Offline Data Preparation
            </CardTitle>
            <p className="text-gray-600">Download essential data for offline access when internet is not available.</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col bg-transparent">
                <Download className="h-6 w-6 mb-2" />
                Download Service Codes
              </Button>
              <Button variant="outline" className="h-20 flex-col bg-transparent">
                <Sync className="h-6 w-6 mb-2" />
                Sync Emergency Contacts
              </Button>
              <Button variant="outline" className="h-20 flex-col bg-transparent">
                <MessageSquare className="h-6 w-6 mb-2" />
                Cache SMS Templates
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
