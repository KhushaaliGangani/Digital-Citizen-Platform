"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Smartphone, QrCode, Shield, Zap, ArrowUpRight, ArrowDownLeft, Copy } from "lucide-react"
import { useState } from "react"

const recentTransactions = [
  {
    id: "TXN001",
    type: "payment",
    description: "Property Tax Payment",
    amount: -2500,
    date: "2024-10-20",
    status: "Success",
    method: "UPI",
  },
  {
    id: "TXN002",
    type: "refund",
    description: "Service Fee Refund",
    amount: 150,
    date: "2024-10-18",
    status: "Success",
    method: "Bank Transfer",
  },
  {
    id: "TXN003",
    type: "payment",
    description: "Driving License Renewal",
    amount: -500,
    date: "2024-10-15",
    status: "Success",
    method: "UPI",
  },
  {
    id: "TXN004",
    type: "payment",
    description: "Water Bill Payment",
    amount: -850,
    date: "2024-10-12",
    status: "Pending",
    method: "Net Banking",
  },
]

const quickPayOptions = [
  { name: "Property Tax", icon: "🏠", amount: "₹2,500" },
  { name: "Water Bill", icon: "💧", amount: "₹850" },
  { name: "Electricity", icon: "⚡", amount: "₹1,200" },
  { name: "Gas Connection", icon: "🔥", amount: "₹650" },
]

export function PaymentsUPI() {
  const [upiId, setUpiId] = useState("citizen@paytm")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Success":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payments & UPI</h1>
          <p className="text-muted-foreground">Secure digital payments for government services</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wallet Balance</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">₹5,240</div>
            <p className="text-xs text-muted-foreground">Available for payments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹8,750</div>
            <p className="text-xs text-muted-foreground">Total payments made</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saved Amount</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹1,200</div>
            <p className="text-xs text-muted-foreground">Through digital payments</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pay" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pay">Make Payment</TabsTrigger>
          <TabsTrigger value="history">Transaction History</TabsTrigger>
          <TabsTrigger value="upi">UPI Settings</TabsTrigger>
          <TabsTrigger value="cards">Saved Cards</TabsTrigger>
        </TabsList>

        <TabsContent value="pay" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Quick Pay
                </CardTitle>
                <CardDescription>Pay for common government services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  {quickPayOptions.map((option, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{option.icon}</span>
                        <span className="font-medium">{option.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary">{option.amount}</span>
                        <Button size="sm">Pay</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Custom Payment
                </CardTitle>
                <CardDescription>Enter payment details manually</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount (₹)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Input
                    placeholder="Payment description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Payment Method</label>
                  <div className="grid gap-2">
                    <Button variant="outline" className="justify-start bg-transparent">
                      <Smartphone className="mr-2 h-4 w-4" />
                      UPI Payment
                    </Button>
                    <Button variant="outline" className="justify-start bg-transparent">
                      <CreditCard className="mr-2 h-4 w-4" />
                      Debit/Credit Card
                    </Button>
                  </div>
                </div>
                <Button className="w-full">
                  <Zap className="mr-2 h-4 w-4" />
                  Pay Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your payment history and status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${transaction.type === "payment" ? "bg-red-100" : "bg-green-100"}`}
                      >
                        {transaction.type === "payment" ? (
                          <ArrowUpRight className="h-4 w-4 text-red-600" />
                        ) : (
                          <ArrowDownLeft className="h-4 w-4 text-green-600" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium">{transaction.description}</h4>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString("en-IN")} • {transaction.method}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                        {transaction.amount > 0 ? "+" : ""}₹{Math.abs(transaction.amount)}
                      </div>
                      <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upi" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                UPI Configuration
              </CardTitle>
              <CardDescription>Manage your UPI ID and payment preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Primary UPI ID</label>
                <div className="flex gap-2">
                  <Input value={upiId} onChange={(e) => setUpiId(e.target.value)} className="flex-1" />
                  <Button variant="outline" size="icon">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Linked Bank Accounts</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">State Bank of India</p>
                      <p className="text-sm text-muted-foreground">****1234</p>
                    </div>
                    <Badge variant="secondary">Primary</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">HDFC Bank</p>
                      <p className="text-sm text-muted-foreground">****5678</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Set Primary
                    </Button>
                  </div>
                </div>
              </div>

              <Button className="w-full">
                <Shield className="mr-2 h-4 w-4" />
                Update UPI Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Saved Payment Methods
              </CardTitle>
              <CardDescription>Manage your saved cards and payment methods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                  <div>
                    <p className="font-medium">HDFC Debit Card</p>
                    <p className="text-sm opacity-90">****1234</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90">Expires</p>
                    <p className="font-medium">12/26</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-green-500 to-teal-600 text-white">
                  <div>
                    <p className="font-medium">SBI Credit Card</p>
                    <p className="text-sm opacity-90">****5678</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-90">Expires</p>
                    <p className="font-medium">08/27</p>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <CreditCard className="mr-2 h-4 w-4" />
                Add New Card
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
