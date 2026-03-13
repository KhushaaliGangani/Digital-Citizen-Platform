"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, AlertTriangle, Calendar, Building, MapPin, Settings, Languages } from "lucide-react"
import {
  getNotifications,
  markNotificationAsRead,
  requestNotificationPermission,
  type Notification,
} from "@/lib/notifications"
import { languages } from "@/lib/i18n"

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [notificationSettings, setNotificationSettings] = useState({
    governmentSchemes: true,
    localFestivals: true,
    emergencyAlerts: true,
    transportUpdates: true,
    civicEngagement: false,
  })

  useEffect(() => {
    setNotifications(getNotifications())

    // Request notification permission on component mount
    requestNotificationPermission()
  }, [])

  const handleMarkAsRead = (id: string) => {
    markNotificationAsRead(id)
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const getNotificationIcon = (type: Notification["type"]) => {
    switch (type) {
      case "emergency":
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case "festival":
        return <Calendar className="h-5 w-5 text-orange-500" />
      case "government_scheme":
        return <Building className="h-5 w-5 text-blue-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: Notification["priority"]) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const filteredNotifications = notifications.filter((n) => n.language === selectedLanguage)
  const unreadCount = filteredNotifications.filter((n) => !n.read).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Notification Center</h1>
          <p className="text-muted-foreground mt-2">
            Stay updated with government schemes, local festivals, and emergency alerts
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(languages).map(([code, name]) => (
                <SelectItem key={code} value={code}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Badge variant="secondary">{unreadCount} unread</Badge>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({filteredNotifications.length})</TabsTrigger>
          <TabsTrigger value="emergency">Emergency</TabsTrigger>
          <TabsTrigger value="government_scheme">Schemes</TabsTrigger>
          <TabsTrigger value="festival">Festivals</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Bell className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No notifications yet</h3>
                <p className="text-muted-foreground text-center">
                  You'll receive notifications about government schemes, festivals, and emergency alerts here.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`cursor-pointer transition-colors ${
                    !notification.read ? "bg-blue-50 border-blue-200" : ""
                  }`}
                  onClick={() => handleMarkAsRead(notification.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">{notification.title}</h3>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                              {notification.priority}
                            </Badge>
                            {notification.location && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                {notification.location.city || notification.location.state}
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {new Date(notification.createdAt).toLocaleString()}
                          </span>
                          {notification.actionUrl && (
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {["emergency", "government_scheme", "festival"].map((type) => (
          <TabsContent key={type} value={type} className="space-y-4">
            <div className="space-y-3">
              {filteredNotifications
                .filter((n) => n.type === type)
                .map((notification) => (
                  <Card
                    key={notification.id}
                    className={`cursor-pointer transition-colors ${
                      !notification.read ? "bg-blue-50 border-blue-200" : ""
                    }`}
                    onClick={() => handleMarkAsRead(notification.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1 space-y-2">
                          <h3 className="font-medium">{notification.title}</h3>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                          <span className="text-xs text-muted-foreground">
                            {new Date(notification.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Customize which notifications you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Government Schemes</h3>
                    <p className="text-sm text-muted-foreground">New government schemes and application deadlines</p>
                  </div>
                  <Switch
                    checked={notificationSettings.governmentSchemes}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, governmentSchemes: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Local Festivals</h3>
                    <p className="text-sm text-muted-foreground">Festival celebrations and local events</p>
                  </div>
                  <Switch
                    checked={notificationSettings.localFestivals}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, localFestivals: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Emergency Alerts</h3>
                    <p className="text-sm text-muted-foreground">Critical emergency and safety alerts</p>
                  </div>
                  <Switch
                    checked={notificationSettings.emergencyAlerts}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, emergencyAlerts: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Transport Updates</h3>
                    <p className="text-sm text-muted-foreground">Public transport delays and route changes</p>
                  </div>
                  <Switch
                    checked={notificationSettings.transportUpdates}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, transportUpdates: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Civic Engagement</h3>
                    <p className="text-sm text-muted-foreground">Polls, surveys, and community participation</p>
                  </div>
                  <Switch
                    checked={notificationSettings.civicEngagement}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, civicEngagement: checked }))
                    }
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <h3 className="font-medium mb-3">Language Preferences</h3>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(languages).map(([code, name]) => (
                      <SelectItem key={code} value={code}>
                        <div className="flex items-center gap-2">
                          <Languages className="h-4 w-4" />
                          {name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full">Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
