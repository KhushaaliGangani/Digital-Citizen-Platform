"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Phone, Users, Award, Clock, CheckCircle } from "lucide-react"

interface Course {
  id: string
  title: string
  titleHindi: string
  description: string
  duration: string
  level: "beginner" | "intermediate" | "advanced"
  progress: number
  completed: boolean
  modules: Module[]
}

interface Module {
  id: string
  title: string
  type: "video" | "interactive" | "quiz"
  duration: string
  completed: boolean
}

export function PMGDISHAPortal() {
  const [selectedLanguage, setSelectedLanguage] = useState("en")

  const courses: Course[] = [
    {
      id: "basic-computer",
      title: "Basic Computer Skills",
      titleHindi: "बुनियादी कंप्यूटर कौशल",
      description: "Learn fundamental computer operations, file management, and basic software usage",
      duration: "40 hours",
      level: "beginner",
      progress: 65,
      completed: false,
      modules: [
        { id: "1", title: "Introduction to Computer", type: "video", duration: "30 min", completed: true },
        { id: "2", title: "Operating System Basics", type: "interactive", duration: "45 min", completed: true },
        { id: "3", title: "File Management", type: "video", duration: "35 min", completed: false },
      ],
    },
    {
      id: "internet-basics",
      title: "Internet and Email",
      titleHindi: "इंटरनेट और ईमेल",
      description: "Master internet browsing, email communication, and online safety",
      duration: "30 hours",
      level: "beginner",
      progress: 30,
      completed: false,
      modules: [
        { id: "1", title: "Internet Basics", type: "video", duration: "25 min", completed: true },
        { id: "2", title: "Web Browsing", type: "interactive", duration: "40 min", completed: false },
        { id: "3", title: "Email Setup", type: "video", duration: "30 min", completed: false },
      ],
    },
    {
      id: "digital-payments",
      title: "Digital Payments & UPI",
      titleHindi: "डिजिटल भुगतान और यूपीआई",
      description: "Learn secure digital payment methods including UPI, BHIM, and online banking",
      duration: "20 hours",
      level: "intermediate",
      progress: 0,
      completed: false,
      modules: [
        { id: "1", title: "UPI Introduction", type: "video", duration: "20 min", completed: false },
        { id: "2", title: "BHIM App Usage", type: "interactive", duration: "35 min", completed: false },
        { id: "3", title: "Online Banking Safety", type: "video", duration: "25 min", completed: false },
      ],
    },
  ]

  const helplineNumbers = [
    { service: "PMGDISHA Helpline", number: "1800-3000-3468", available: "24/7" },
    { service: "Digital India Helpline", number: "1800-233-1555", available: "9 AM - 6 PM" },
    { service: "Cyber Crime Helpline", number: "1930", available: "24/7" },
    { service: "Senior Citizen Helpline", number: "14567", available: "24/7" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">PMGDISHA Digital Literacy</h1>
          <p className="text-muted-foreground mt-2">
            Pradhan Mantri Gramin Digital Saksharta Abhiyan - Empowering Rural India with Digital Skills
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            Digital India Initiative
          </Badge>
          <Button variant="outline" onClick={() => setSelectedLanguage(selectedLanguage === "en" ? "hi" : "en")}>
            {selectedLanguage === "en" ? "हिंदी" : "English"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="courses" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="helpline">Helpline</TabsTrigger>
          <TabsTrigger value="centers">Training Centers</TabsTrigger>
          <TabsTrigger value="certificate">Certificate</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant={course.level === "beginner" ? "default" : "secondary"}>{course.level}</Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </div>
                  </div>
                  <CardTitle className="text-lg">
                    {selectedLanguage === "hi" ? course.titleHindi : course.title}
                  </CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Modules</h4>
                    {course.modules.slice(0, 3).map((module) => (
                      <div key={module.id} className="flex items-center gap-2 text-sm">
                        {module.completed ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                        )}
                        <span className={module.completed ? "line-through text-muted-foreground" : ""}>
                          {module.title}
                        </span>
                        <Badge variant="outline" className="ml-auto text-xs">
                          {module.duration}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full" variant={course.progress > 0 ? "default" : "outline"}>
                    {course.progress > 0 ? "Continue Learning" : "Start Course"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="helpline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Digital Literacy Helplines
              </CardTitle>
              <CardDescription>Get help with digital literacy training and technical support</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {helplineNumbers.map((helpline, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <h3 className="font-medium">{helpline.service}</h3>
                    <p className="text-2xl font-bold text-primary mt-1">{helpline.number}</p>
                    <p className="text-sm text-muted-foreground">Available: {helpline.available}</p>
                    <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                      Call Now
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SMS & IVR Support</CardTitle>
              <CardDescription>Access digital literacy support via SMS and voice calls for rural areas</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium">SMS Support</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Send SMS "HELP" to <strong>9999999999</strong> for course information
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-medium">IVR Support</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Call <strong>1800-3000-3468</strong> and press 2 for voice-guided assistance
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="centers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Nearby Training Centers
              </CardTitle>
              <CardDescription>Find PMGDISHA training centers in your area</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Common Service Center - Andheri",
                    address: "Shop No. 15, Andheri East, Mumbai - 400069",
                    distance: "2.3 km",
                    phone: "022-2821-5555",
                  },
                  {
                    name: "Digital Seva Kendra - Bandra",
                    address: "Plot 45, Bandra West, Mumbai - 400050",
                    distance: "4.1 km",
                    phone: "022-2640-7777",
                  },
                  {
                    name: "PMGDISHA Center - Kurla",
                    address: "Building A, Kurla East, Mumbai - 400024",
                    distance: "6.8 km",
                    phone: "022-2507-3333",
                  },
                ].map((center, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="font-medium">{center.name}</h3>
                        <p className="text-sm text-muted-foreground">{center.address}</p>
                        <p className="text-sm text-muted-foreground">Phone: {center.phone}</p>
                      </div>
                      <Badge variant="outline">{center.distance}</Badge>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        Get Directions
                      </Button>
                      <Button variant="outline" size="sm">
                        Book Slot
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certificate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Digital Literacy Certificate
              </CardTitle>
              <CardDescription>Download your PMGDISHA completion certificate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 border-2 border-dashed border-primary/20 rounded-lg text-center">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Certificate Available</h3>
                <p className="text-muted-foreground mb-4">
                  You have completed 2 out of 3 courses. Complete all courses to download your certificate.
                </p>
                <Button disabled>Download Certificate</Button>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-4">
                  <div className="text-2xl font-bold text-green-600">2</div>
                  <div className="text-sm text-muted-foreground">Completed Courses</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-2xl font-bold text-blue-600">65%</div>
                  <div className="text-sm text-muted-foreground">Overall Progress</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-2xl font-bold text-orange-600">40</div>
                  <div className="text-sm text-muted-foreground">Hours Completed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
