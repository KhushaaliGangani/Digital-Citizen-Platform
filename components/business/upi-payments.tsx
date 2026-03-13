"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { QrCode, TrendingUp, ArrowUpRight, ArrowDownLeft, Settings, Shield } from "lucide-react"
import { useState } from "react"

const paymentMethods = [
  { name: "UPI", enabled: true, fee: "0%", volume: "₹2,45,000", transactions: 1247 },
  { name: "Credit Cards", enabled: true, fee: "1.8%", volume: "₹1,89,000", transactions: 456 },
  { name: "Debit Cards", enabled: true, fee: "0.9%", volume: "₹98,000", transactions: 234 },
  { name: "Net Banking", enabled: false, fee: "1.2%", volume: "₹45,000", transactions: 89 },
]

const recentTransactions = [
  {
    id: "TXN001",
    customer: "Priya Sharma",
    amount: 1250,
    method: "UPI",
    status: "Success",
    time: "2 min ago",
    type: "payment",
  },
  {
    id: "TXN002",
    customer: "Rajesh Kumar",
    amount: 850,
    method: "Credit Card",
    status: "Success",
    time: "15 min ago",
    type: "payment",
  },
  {
    id: "TXN003",
    customer: "Refund - Order #1234",
    amount: 450,
    method: "UPI",
    status: "Processed",
    time: "1 hour ago",
    type: "refund",
  },
]

export function BusinessUPIPayments() {
  const [qrCodeGenerated, setQrCodeGenerated] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Success":
        return "bg-green-100 text-green-800"
      case "Processed":
        return "bg-blue-100 text-blue-800"
      case "Failed":
        return "bg-red-100 text-red-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">UPI & Payments</h1>
          <p className="text-muted-foreground">Manage your business payment methods and transactions</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">₹12,450</div>
            <p className="text-xs text-muted-foreground">+15% from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">+8 from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">98.5%</div>
            <p className="text-xs text-muted-foreground">+0.5% improvement</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Settlement Time</CardTitle>
            <ArrowDownLeft className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">T+1</div>
            <p className="text-xs text-muted-foreground">Next business day</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="qr-code">QR Code</TabsTrigger>
          <TabsTrigger value="settings">Payment Settings</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Manage your accepted payment methods</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {paymentMethods.map((method, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{method.name}</h4>
                        <Badge variant={method.enabled ? "default" : "secondary"}>
                          {method.enabled ? "Enabled" : "Disabled"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Fee: {method.fee} • Volume: {method.volume}
                      </p>
                    </div>
                    <Switch checked={method.enabled} />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest payment activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${transaction.type === "payment" ? "bg-green-100" : "bg-blue-100"}`}
                      >
                        {transaction.type === "payment" ? (
                          <ArrowUpRight className="h-4 w-4 text-green-600" />
                        ) : (
                          <ArrowDownLeft className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{transaction.customer}</h4>
                        <p className="text-xs text-muted-foreground">
                          {transaction.method} • {transaction.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`font-semibold ${transaction.type === "payment" ? "text-green-600" : "text-blue-600"}`}
                      >
                        {transaction.type === "payment" ? "+" : "-"}₹{transaction.amount}
                      </div>
                      <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="qr-code" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Generate Payment QR Code
                </CardTitle>
                <CardDescription>Create QR codes for quick payments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Payment Amount (Optional)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount or leave blank for any amount"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                  />
                </div>
                <Button className="w-full" onClick={() => setQrCodeGenerated(true)}>
                  <QrCode className="mr-2 h-4 w-4" />
                  Generate QR Code
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Payment QR Code</CardTitle>
                <CardDescription>Display this QR code for customer payments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {qrCodeGenerated ? (
                  <div className="text-center space-y-4">
                    <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mx-auto">
                      <div className="text-center">
                        <QrCode className="h-16 w-16 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">QR Code Generated</p>
                        {paymentAmount && <p className="text-lg font-bold text-primary">₹{paymentAmount}</p>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Download
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Print
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <QrCode className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-muted-foreground">Generate a QR code to get started</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Payment Configuration
              </CardTitle>
              <CardDescription>Configure your payment preferences and settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Business Information</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business Name</label>
                    <Input defaultValue="Mario's Italian Restaurant" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">UPI ID</label>
                    <Input defaultValue="marios@paytm" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Payment Preferences</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-settlement</p>
                      <p className="text-sm text-muted-foreground">Automatically settle payments to your account</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Payment notifications</p>
                      <p className="text-sm text-muted-foreground">Receive SMS/email for each transaction</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Refund processing</p>
                      <p className="text-sm text-muted-foreground">Enable instant refund processing</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>

              <Button className="w-full">
                <Shield className="mr-2 h-4 w-4" />
                Save Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Reports</CardTitle>
              <CardDescription>Download detailed payment reports and analytics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-4 border rounded-lg text-center">
                  <h4 className="font-medium">Daily Report</h4>
                  <p className="text-sm text-muted-foreground mb-3">Today's transactions summary</p>
                  <Button size="sm" variant="outline">
                    Download
                  </Button>
                </div>
                <div className="p-4 border rounded-lg text-center">
                  <h4 className="font-medium">Weekly Report</h4>
                  <p className="text-sm text-muted-foreground mb-3">Last 7 days analytics</p>
                  <Button size="sm" variant="outline">
                    Download
                  </Button>
                </div>
                <div className="p-4 border rounded-lg text-center">
                  <h4 className="font-medium">Monthly Report</h4>
                  <p className="text-sm text-muted-foreground mb-3">Complete month breakdown</p>
                  <Button size="sm" variant="outline">
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
