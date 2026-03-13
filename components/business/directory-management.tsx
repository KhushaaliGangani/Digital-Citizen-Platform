"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Building2, Phone, Clock, Globe, Camera, Star, Edit, Save, Upload, Trash2, Plus, Eye } from "lucide-react"

export function DirectoryManagement() {
  const [isEditing, setIsEditing] = useState(false)
  const [businessInfo, setBusinessInfo] = useState({
    name: "Mario's Italian Kitchen",
    category: "restaurants",
    description:
      "Authentic Italian cuisine with fresh ingredients and traditional recipes. Family-owned restaurant serving the community for over 20 years.",
    address: "123 Main St, Downtown",
    phone: "(555) 123-4567",
    email: "info@mariositalian.com",
    website: "www.mariositalian.com",
    hours: {
      monday: { open: "11:00", close: "22:00", closed: false },
      tuesday: { open: "11:00", close: "22:00", closed: false },
      wednesday: { open: "11:00", close: "22:00", closed: false },
      thursday: { open: "11:00", close: "22:00", closed: false },
      friday: { open: "11:00", close: "23:00", closed: false },
      saturday: { open: "11:00", close: "23:00", closed: false },
      sunday: { open: "12:00", close: "21:00", closed: false },
    },
    tags: ["Italian", "Family-friendly", "Takeout", "Delivery", "Outdoor Seating"],
    socialMedia: {
      facebook: "facebook.com/mariositalian",
      instagram: "@mariositalian",
      twitter: "@mariositalian",
    },
  })

  const categories = [
    { value: "restaurants", label: "Restaurants & Food" },
    { value: "retail", label: "Retail & Shopping" },
    { value: "services", label: "Professional Services" },
    { value: "healthcare", label: "Healthcare & Medical" },
    { value: "automotive", label: "Automotive" },
    { value: "beauty", label: "Beauty & Wellness" },
    { value: "education", label: "Education & Training" },
    { value: "entertainment", label: "Entertainment & Recreation" },
  ]

  const businessImages = [
    { id: "1", url: "/italian-restaurant-interior.png", alt: "Restaurant Interior", primary: true },
    { id: "2", url: "/cozy-coffee-shop.png", alt: "Dining Area", primary: false },
    { id: "3", url: "/fashion-boutique-interior.png", alt: "Kitchen View", primary: false },
  ]

  const handleSave = () => {
    setIsEditing(false)
    // Save business information
  }

  const handleImageUpload = () => {
    // Handle image upload
  }

  const handleImageDelete = (imageId: string) => {
    // Handle image deletion
  }

  const dayNames = {
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    saturday: "Saturday",
    sunday: "Sunday",
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Directory Management</h1>
          <p className="text-muted-foreground">Manage your business listing and information</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Preview Listing
          </Button>
          {isEditing ? (
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList>
          <TabsTrigger value="basic">Basic Information</TabsTrigger>
          <TabsTrigger value="hours">Hours & Contact</TabsTrigger>
          <TabsTrigger value="media">Photos & Media</TabsTrigger>
          <TabsTrigger value="social">Social Media</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Business Information
              </CardTitle>
              <CardDescription>Update your basic business details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    value={businessInfo.name}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, name: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={businessInfo.category}
                    onValueChange={(value) => setBusinessInfo({ ...businessInfo, category: value })}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Business Description</Label>
                <Textarea
                  id="description"
                  value={businessInfo.description}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, description: e.target.value })}
                  disabled={!isEditing}
                  rows={4}
                  placeholder="Describe your business, services, and what makes you unique..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={businessInfo.address}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, address: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <Label>Tags & Specialties</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {businessInfo.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      {isEditing && (
                        <button
                          onClick={() => {
                            const newTags = businessInfo.tags.filter((_, i) => i !== index)
                            setBusinessInfo({ ...businessInfo, tags: newTags })
                          }}
                          className="ml-1 hover:text-destructive"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </Badge>
                  ))}
                  {isEditing && (
                    <Button size="sm" variant="outline" className="h-6 bg-transparent">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Tag
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hours" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Business Hours
                </CardTitle>
                <CardDescription>Set your operating hours for each day</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(businessInfo.hours).map(([day, hours]) => (
                  <div key={day} className="flex items-center gap-4">
                    <div className="w-20 text-sm font-medium">{dayNames[day]}</div>
                    <Switch
                      checked={!hours.closed}
                      onCheckedChange={(checked) => {
                        setBusinessInfo({
                          ...businessInfo,
                          hours: {
                            ...businessInfo.hours,
                            [day]: { ...hours, closed: !checked },
                          },
                        })
                      }}
                      disabled={!isEditing}
                    />
                    {!hours.closed ? (
                      <div className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={hours.open}
                          onChange={(e) => {
                            setBusinessInfo({
                              ...businessInfo,
                              hours: {
                                ...businessInfo.hours,
                                [day]: { ...hours, open: e.target.value },
                              },
                            })
                          }}
                          disabled={!isEditing}
                          className="w-24"
                        />
                        <span className="text-muted-foreground">to</span>
                        <Input
                          type="time"
                          value={hours.close}
                          onChange={(e) => {
                            setBusinessInfo({
                              ...businessInfo,
                              hours: {
                                ...businessInfo.hours,
                                [day]: { ...hours, close: e.target.value },
                              },
                            })
                          }}
                          disabled={!isEditing}
                          className="w-24"
                        />
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Closed</span>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Contact Information
                </CardTitle>
                <CardDescription>How customers can reach you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={businessInfo.phone}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, phone: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={businessInfo.email}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, email: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={businessInfo.website}
                    onChange={(e) => setBusinessInfo({ ...businessInfo, website: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="media" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Business Photos
              </CardTitle>
              <CardDescription>Upload photos to showcase your business</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {businessImages.map((image) => (
                  <div key={image.id} className="relative group">
                    <img
                      src={image.url || "/placeholder.svg"}
                      alt={image.alt}
                      className="w-full h-48 object-cover rounded-lg border"
                    />
                    {image.primary && <Badge className="absolute top-2 left-2 bg-primary">Primary</Badge>}
                    {isEditing && (
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                        <Button size="sm" variant="secondary">
                          <Star className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleImageDelete(image.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {isEditing && (
                <Button onClick={handleImageUpload} variant="outline" className="w-full bg-transparent">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload New Photo
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Social Media Links
              </CardTitle>
              <CardDescription>Connect your social media accounts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="facebook">Facebook</Label>
                <Input
                  id="facebook"
                  value={businessInfo.socialMedia.facebook}
                  onChange={(e) =>
                    setBusinessInfo({
                      ...businessInfo,
                      socialMedia: { ...businessInfo.socialMedia, facebook: e.target.value },
                    })
                  }
                  disabled={!isEditing}
                  placeholder="facebook.com/yourbusiness"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input
                  id="instagram"
                  value={businessInfo.socialMedia.instagram}
                  onChange={(e) =>
                    setBusinessInfo({
                      ...businessInfo,
                      socialMedia: { ...businessInfo.socialMedia, instagram: e.target.value },
                    })
                  }
                  disabled={!isEditing}
                  placeholder="@yourbusiness"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="twitter">Twitter</Label>
                <Input
                  id="twitter"
                  value={businessInfo.socialMedia.twitter}
                  onChange={(e) =>
                    setBusinessInfo({
                      ...businessInfo,
                      socialMedia: { ...businessInfo.socialMedia, twitter: e.target.value },
                    })
                  }
                  disabled={!isEditing}
                  placeholder="@yourbusiness"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
