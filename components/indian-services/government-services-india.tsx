"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CreditCard,
  FileText,
  Smartphone,
  Building,
  Heart,
  GraduationCap,
  Home,
  Shield,
  ExternalLink,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react"
import { indianStates, indianCities } from "@/lib/i18n"

interface ServiceApplication {
  id: string
  serviceName: string
  applicationId: string
  status: "pending" | "in_progress" | "approved" | "rejected"
  appliedDate: string
  expectedDate?: string
  documents: string[]
}

export function GovernmentServicesIndia() {
  const [selectedState, setSelectedState] = useState("")
  const [selectedCity, setSelectedCity] = useState("")
  const [applications, setApplications] = useState<ServiceApplication[]>([
    {
      id: "1",
      serviceName: "PAN Card Application",
      applicationId: "PAN2024001234",
      status: "in_progress",
      appliedDate: "2024-01-15",
      expectedDate: "2024-02-15",
      documents: ["Aadhaar Card", "Address Proof"],
    },
    {
      id: "2",
      serviceName: "Aadhaar Update",
      applicationId: "AAD2024005678",
      status: "approved",
      appliedDate: "2024-01-10",
      documents: ["Address Proof", "Photo"],
    },
  ])

  const coreServices = [
    {
      id: "pan",
      name: "PAN Card",
      nameHindi: "पैन कार्ड",
      description: "Apply for new PAN card or make corrections",
      icon: CreditCard,
      category: "Identity",
      processingTime: "15-20 days",
      fee: "₹110",
      documents: ["Aadhaar Card", "Address Proof", "Date of Birth Proof"],
      url: "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html",
    },
    {
      id: "aadhaar",
      name: "Aadhaar Services",
      nameHindi: "आधार सेवाएं",
      description: "Aadhaar enrollment, update, and download",
      icon: Shield,
      category: "Identity",
      processingTime: "90 days",
      fee: "Free",
      documents: ["Proof of Identity", "Proof of Address", "Date of Birth Proof"],
      url: "https://uidai.gov.in/",
    },
    {
      id: "digilocker",
      name: "DigiLocker",
      nameHindi: "डिजीलॉकर",
      description: "Digital document wallet by Government of India",
      icon: FileText,
      category: "Digital Services",
      processingTime: "Instant",
      fee: "Free",
      documents: ["Aadhaar Card", "Mobile Number"],
      url: "https://digilocker.gov.in/",
    },
    {
      id: "umang",
      name: "UMANG App",
      nameHindi: "उमंग ऐप",
      description: "Unified Mobile Application for New-age Governance",
      icon: Smartphone,
      category: "Digital Services",
      processingTime: "Instant",
      fee: "Free",
      documents: ["Mobile Number", "Aadhaar/PAN"],
      url: "https://web.umang.gov.in/",
    },
    {
      id: "pmjay",
      name: "PM-JAY",
      nameHindi: "पीएम-जय",
      description: "Pradhan Mantri Jan Arogya Yojana - Health Insurance",
      icon: Heart,
      category: "Healthcare",
      processingTime: "30 days",
      fee: "Free",
      documents: ["Aadhaar Card", "Ration Card", "Income Certificate"],
      url: "https://pmjay.gov.in/",
    },
    {
      id: "ehospital",
      name: "e-Hospital",
      nameHindi: "ई-अस्पताल",
      description: "Online registration and appointment booking",
      icon: Building,
      category: "Healthcare",
      processingTime: "Instant",
      fee: "As per hospital",
      documents: ["Aadhaar Card", "Mobile Number"],
      url: "https://www.ehospital.gov.in/",
    },
    {
      id: "scholarship",
      name: "National Scholarship Portal",
      nameHindi: "राष्ट्रीय छात्रवृत्ति पोर्टल",
      description: "Apply for various government scholarships",
      icon: GraduationCap,
      category: "Education",
      processingTime: "60-90 days",
      fee: "Free",
      documents: ["Academic Certificates", "Income Certificate", "Caste Certificate"],
      url: "https://scholarships.gov.in/",
    },
    {
      id: "pmay",
      name: "PM Awas Yojana",
      nameHindi: "पीएम आवास योजना",
      description: "Housing for All scheme application",
      icon: Home,
      category: "Housing",
      processingTime: "90-120 days",
      fee: "Free",
      documents: ["Aadhaar Card", "Income Certificate", "Property Documents"],
      url: "https://pmaymis.gov.in/",
    },
  ]

  const getStatusIcon = (status: ServiceApplication["status"]) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "in_progress":
        return <Clock className="h-4 w-4 text-blue-500" />
      case "rejected":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: ServiceApplication["status"]) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "in_progress":
        return "bg-blue-100 text-blue-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Government Services</h1>
          <p className="text-muted-foreground mt-2">Access all Indian government services in one place</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="digital-india-badge">
            Digital India
          </Badge>
          <Badge variant="outline">Integrated with UMANG</Badge>
        </div>
      </div>

      <Tabs defaultValue="services" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="services">All Services</TabsTrigger>
          <TabsTrigger value="applications">My Applications</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="services" className="space-y-4">
          <div className="grid gap-2 md:grid-cols-3">
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger>
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {indianStates.map((state) => (
                  <SelectItem key={state.code} value={state.code}>
                    {state.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                {indianCities
                  .filter((city) => !selectedState || city.state === selectedState)
                  .map((city) => (
                    <SelectItem key={city.name} value={city.name}>
                      {city.name} - {city.pincode}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>

            <Button variant="outline">Filter Services</Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service) => (
              <Card key={service.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <service.icon className="h-8 w-8 text-primary" />
                    <Badge variant="outline">{service.category}</Badge>
                  </div>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">{service.nameHindi}</CardDescription>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Processing Time:</span>
                      <p className="text-muted-foreground">{service.processingTime}</p>
                    </div>
                    <div>
                      <span className="font-medium">Fee:</span>
                      <p className="text-muted-foreground">{service.fee}</p>
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-sm">Required Documents:</span>
                    <ul className="text-xs text-muted-foreground mt-1 space-y-1">
                      {service.documents.slice(0, 2).map((doc, index) => (
                        <li key={index}>• {doc}</li>
                      ))}
                      {service.documents.length > 2 && <li>• +{service.documents.length - 2} more</li>}
                    </ul>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1" size="sm">
                      Apply Now
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Applications</CardTitle>
              <CardDescription>Track the status of your government service applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {applications.map((application) => (
                  <div key={application.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{application.serviceName}</h3>
                      <Badge className={getStatusColor(application.status)}>
                        {getStatusIcon(application.status)}
                        <span className="ml-1 capitalize">{application.status.replace("_", " ")}</span>
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Application ID:</span>
                        <p>{application.applicationId}</p>
                      </div>
                      <div>
                        <span className="font-medium">Applied Date:</span>
                        <p>{new Date(application.appliedDate).toLocaleDateString()}</p>
                      </div>
                      {application.expectedDate && (
                        <div>
                          <span className="font-medium">Expected Completion:</span>
                          <p>{new Date(application.expectedDate).toLocaleDateString()}</p>
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Documents:</span>
                        <p>{application.documents.join(", ")}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        Track Status
                      </Button>
                      <Button variant="outline" size="sm">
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

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Document Vault</CardTitle>
              <CardDescription>Securely store and access your government documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 border-2 border-dashed border-primary/20 rounded-lg text-center">
                  <Upload className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-medium mb-1">Upload Documents</h3>
                  <p className="text-sm text-muted-foreground mb-3">Drag and drop or click to upload</p>
                  <Button variant="outline" size="sm">
                    Choose Files
                  </Button>
                </div>

                <div className="space-y-3">
                  {[
                    { name: "Aadhaar Card", type: "PDF", size: "2.1 MB", verified: true },
                    { name: "PAN Card", type: "PDF", size: "1.8 MB", verified: true },
                    { name: "Driving License", type: "PDF", size: "3.2 MB", verified: false },
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="font-medium text-sm">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {doc.type} • {doc.size}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {doc.verified && (
                          <Badge variant="secondary" className="text-xs">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>View and manage your government service payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    service: "PAN Card Application",
                    amount: "₹110",
                    date: "2024-01-15",
                    method: "UPI",
                    status: "Success",
                  },
                  {
                    service: "Passport Application",
                    amount: "₹1,500",
                    date: "2024-01-10",
                    method: "Net Banking",
                    status: "Success",
                  },
                  {
                    service: "Driving License Renewal",
                    amount: "₹200",
                    date: "2024-01-05",
                    method: "BHIM",
                    status: "Success",
                  },
                ].map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{payment.service}</h3>
                      <p className="text-sm text-muted-foreground">
                        {payment.date} • {payment.method}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{payment.amount}</p>
                      <Badge variant="secondary" className="text-xs">
                        {payment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
