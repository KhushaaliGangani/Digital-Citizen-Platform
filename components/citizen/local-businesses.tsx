"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  MapPin,
  Phone,
  Clock,
  Star,
  Filter,
  Heart,
  Share2,
  ExternalLink,
  Utensils,
  ShoppingBag,
  Wrench,
  Stethoscope,
} from "lucide-react"

export function LocalBusinesses() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "All Categories", icon: ShoppingBag },
    { id: "restaurants", name: "Restaurants", icon: Utensils },
    { id: "retail", name: "Retail", icon: ShoppingBag },
    { id: "services", name: "Services", icon: Wrench },
    { id: "healthcare", name: "Healthcare", icon: Stethoscope },
  ]

  const businesses = [
    {
      id: "1",
      name: "Mario's Italian Kitchen",
      category: "restaurants",
      rating: 4.8,
      reviews: 124,
      address: "123 Main St, Downtown",
      phone: "(555) 123-4567",
      hours: "11:00 AM - 10:00 PM",
      description: "Authentic Italian cuisine with fresh ingredients and traditional recipes.",
      image: "/italian-restaurant-interior.png",
      tags: ["Italian", "Family-friendly", "Takeout"],
      verified: true,
      featured: true,
    },
    {
      id: "2",
      name: "TechFix Solutions",
      category: "services",
      rating: 4.6,
      reviews: 89,
      address: "456 Tech Ave, Business District",
      phone: "(555) 987-6543",
      hours: "9:00 AM - 6:00 PM",
      description: "Computer repair and IT services for homes and businesses.",
      image: "/computer-repair-shop.png",
      tags: ["Computer Repair", "IT Support", "Same-day Service"],
      verified: true,
      featured: false,
    },
    {
      id: "3",
      name: "Green Valley Pharmacy",
      category: "healthcare",
      rating: 4.9,
      reviews: 156,
      address: "789 Health Blvd, Medical Center",
      phone: "(555) 456-7890",
      hours: "8:00 AM - 9:00 PM",
      description: "Full-service pharmacy with prescription delivery and health consultations.",
      image: "/modern-pharmacy-interior.jpg",
      tags: ["Pharmacy", "Delivery", "Health Consultations"],
      verified: true,
      featured: true,
    },
    {
      id: "4",
      name: "Artisan Coffee Roasters",
      category: "restaurants",
      rating: 4.7,
      reviews: 203,
      address: "321 Coffee St, Arts District",
      phone: "(555) 234-5678",
      hours: "6:00 AM - 8:00 PM",
      description: "Locally roasted coffee beans and artisanal pastries in a cozy atmosphere.",
      image: "/cozy-coffee-shop.png",
      tags: ["Coffee", "Pastries", "Local Roasting"],
      verified: true,
      featured: false,
    },
    {
      id: "5",
      name: "Fashion Forward Boutique",
      category: "retail",
      rating: 4.5,
      reviews: 67,
      address: "654 Style Ave, Shopping District",
      phone: "(555) 345-6789",
      hours: "10:00 AM - 8:00 PM",
      description: "Trendy clothing and accessories for the modern professional.",
      image: "/fashion-boutique-interior.png",
      tags: ["Fashion", "Professional Wear", "Accessories"],
      verified: true,
      featured: false,
    },
    {
      id: "6",
      name: "City Dental Care",
      category: "healthcare",
      rating: 4.8,
      reviews: 91,
      address: "987 Smile Lane, Medical Plaza",
      phone: "(555) 567-8901",
      hours: "8:00 AM - 5:00 PM",
      description: "Comprehensive dental care with the latest technology and gentle approach.",
      image: "/modern-dental-office.png",
      tags: ["Dental Care", "Modern Equipment", "Family Dentistry"],
      verified: true,
      featured: true,
    },
  ]

  const filteredBusinesses = businesses.filter((business) => {
    const matchesSearch =
      business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || business.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const featuredBusinesses = businesses.filter((business) => business.featured)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Local Business Directory</h1>
          <p className="text-muted-foreground">Discover and support local businesses in your community</p>
        </div>
        <Button>
          <MapPin className="mr-2 h-4 w-4" />
          View Map
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search businesses, services, or products..."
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
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    <div className="flex items-center gap-2">
                      <category.icon className="h-4 w-4" />
                      {category.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Businesses</TabsTrigger>
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="nearby">Nearby</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map((business) => (
              <Card key={business.id} className="hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={business.image || "/placeholder.svg"}
                    alt={business.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  {business.featured && <Badge className="absolute top-2 left-2 bg-secondary">Featured</Badge>}
                  {business.verified && <Badge className="absolute top-2 right-2 bg-green-600">Verified</Badge>}
                  <Button size="icon" variant="ghost" className="absolute bottom-2 right-2 bg-white/80 hover:bg-white">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{business.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{business.rating}</span>
                      <span className="text-sm text-muted-foreground">({business.reviews})</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{business.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{business.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{business.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{business.hours}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {business.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1">
                      <Phone className="mr-2 h-4 w-4" />
                      Call
                    </Button>
                    <Button size="sm" variant="outline">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="featured" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBusinesses.map((business) => (
              <Card key={business.id} className="hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={business.image || "/placeholder.svg"}
                    alt={business.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-2 left-2 bg-secondary">Featured</Badge>
                  <Badge className="absolute top-2 right-2 bg-green-600">Verified</Badge>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{business.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{business.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{business.description}</p>
                  <Button className="w-full">View Details</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="nearby">
          <Card>
            <CardContent className="p-8 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Enable Location Services</h3>
              <p className="text-muted-foreground mb-4">Allow location access to see businesses near you</p>
              <Button>Enable Location</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="favorites">
          <Card>
            <CardContent className="p-8 text-center">
              <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Favorites Yet</h3>
              <p className="text-muted-foreground mb-4">Start adding businesses to your favorites to see them here</p>
              <Button variant="outline">Browse Businesses</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
