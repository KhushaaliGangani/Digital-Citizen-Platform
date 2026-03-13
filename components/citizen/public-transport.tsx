"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bus, Train, MapPin, Clock, Navigation, Zap, Star } from "lucide-react"
import { useState } from "react"

const busRoutes = [
  {
    id: "B1",
    name: "Mumbai Central - Andheri",
    status: "On Time",
    nextArrival: "5 min",
    fare: "₹25",
    stops: 18,
    type: "AC Bus",
  },
  {
    id: "B2",
    name: "Delhi Gate - Connaught Place",
    status: "Delayed",
    nextArrival: "12 min",
    fare: "₹15",
    stops: 12,
    type: "Regular",
  },
  {
    id: "B3",
    name: "Bangalore City - Electronic City",
    status: "On Time",
    nextArrival: "8 min",
    fare: "₹30",
    stops: 22,
    type: "Volvo AC",
  },
]

const trainRoutes = [
  {
    id: "T1",
    name: "Mumbai Local - Western Line",
    from: "Churchgate",
    to: "Virar",
    nextTrain: "3 min",
    platform: "Platform 1",
    status: "On Time",
    fare: "₹10",
  },
  {
    id: "T2",
    name: "Delhi Metro - Blue Line",
    from: "Rajiv Chowk",
    to: "Dwarka",
    nextTrain: "6 min",
    platform: "Platform 2",
    status: "On Time",
    fare: "₹35",
  },
  {
    id: "T3",
    name: "Chennai Suburban",
    from: "Chennai Central",
    to: "Tambaram",
    nextTrain: "15 min",
    platform: "Platform 3",
    status: "Delayed",
    fare: "₹8",
  },
]

const nearbyStops = [
  {
    name: "Central Bus Station",
    distance: "0.2 km",
    walkTime: "3 min",
    routes: ["B1", "B4", "B7", "B12"],
    type: "bus",
  },
  {
    name: "Metro Station - Line 1",
    distance: "0.5 km",
    walkTime: "7 min",
    routes: ["Blue Line", "Red Line"],
    type: "metro",
  },
  {
    name: "Railway Station",
    distance: "1.2 km",
    walkTime: "15 min",
    routes: ["Western Line", "Central Line"],
    type: "train",
  },
]

export function PublicTransport() {
  const [fromLocation, setFromLocation] = useState("")
  const [toLocation, setToLocation] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On Time":
        return "bg-green-100 text-green-800"
      case "Delayed":
        return "bg-red-100 text-red-800"
      case "Cancelled":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Public Transport</h1>
          <p className="text-muted-foreground">Real-time information for buses, trains, and metro services</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Plan Your Journey
          </CardTitle>
          <CardDescription>Find the best route for your destination</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">From</label>
              <Input
                placeholder="Enter starting location"
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">To</label>
              <Input
                placeholder="Enter destination"
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
              />
            </div>
          </div>
          <Button className="w-full">
            <Navigation className="mr-2 h-4 w-4" />
            Find Routes
          </Button>
        </CardContent>
      </Card>

      <Tabs defaultValue="buses" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="buses">Buses</TabsTrigger>
          <TabsTrigger value="trains">Trains & Metro</TabsTrigger>
          <TabsTrigger value="nearby">Nearby Stops</TabsTrigger>
          <TabsTrigger value="passes">Passes & Cards</TabsTrigger>
        </TabsList>

        <TabsContent value="buses" className="space-y-4">
          <div className="grid gap-4">
            {busRoutes.map((route) => (
              <Card key={route.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Bus className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{route.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {route.type} • {route.stops} stops
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(route.status)}>{route.status}</Badge>
                      <p className="text-sm text-muted-foreground mt-1">Next: {route.nextArrival}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {route.nextArrival}
                      </span>
                      <span className="font-semibold text-primary">{route.fare}</span>
                    </div>
                    <Button size="sm" variant="outline">
                      Track Live
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trains" className="space-y-4">
          <div className="grid gap-4">
            {trainRoutes.map((route) => (
              <Card key={route.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Train className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{route.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {route.from} → {route.to}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(route.status)}>{route.status}</Badge>
                      <p className="text-sm text-muted-foreground mt-1">{route.platform}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Next: {route.nextTrain}
                      </span>
                      <span className="font-semibold text-primary">{route.fare}</span>
                    </div>
                    <Button size="sm" variant="outline">
                      View Schedule
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="nearby" className="space-y-4">
          <div className="grid gap-4">
            {nearbyStops.map((stop, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{stop.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {stop.distance} • {stop.walkTime} walk
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Navigation className="mr-2 h-4 w-4" />
                      Directions
                    </Button>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-medium mb-2">Available Routes:</p>
                    <div className="flex gap-2 flex-wrap">
                      {stop.routes.map((route) => (
                        <Badge key={route} variant="secondary">
                          {route}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="passes" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Monthly Pass
                </CardTitle>
                <CardDescription>Unlimited travel for 30 days</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-2xl font-bold text-primary">₹1,200</div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    All bus routes included
                  </li>
                  <li className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    Metro connectivity
                  </li>
                  <li className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    Mobile wallet integration
                  </li>
                </ul>
                <Button className="w-full">Purchase Pass</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Smart Card
                </CardTitle>
                <CardDescription>Rechargeable travel card</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-2xl font-bold text-primary">₹50</div>
                <p className="text-sm text-muted-foreground">One-time card fee + recharge amount</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    Contactless payments
                  </li>
                  <li className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    Auto-recharge available
                  </li>
                  <li className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    Balance protection
                  </li>
                </ul>
                <Button className="w-full bg-transparent" variant="outline">
                  Order Card
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
