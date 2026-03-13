"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  FileText,
  Building2,
  Calendar,
  Bus,
  AlertTriangle,
  MessageSquare,
  BarChart3,
  Users,
  Settings,
  Shield,
  CreditCard,
  Vote,
  Bell,
  BookOpen,
  Languages,
  Phone,
  Bot,
  Trophy,
  WifiOff,
} from "lucide-react"
import { type User, hasRole } from "@/lib/auth"

interface SidebarProps {
  user: User
  activeSection: string
  onSectionChange: (section: string) => void
  isOpen?: boolean
}

export function Sidebar({ user, activeSection, onSectionChange, isOpen = true }: SidebarProps) {
  const citizenMenuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "services", label: "Government Services", icon: FileText },
    { id: "businesses", label: "Local Directory", icon: Building2 },
    { id: "events", label: "Community Events", icon: Calendar },
    { id: "transport", label: "Public Transport", icon: Bus },
    { id: "emergency", label: "Emergency Services", icon: AlertTriangle },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "digital-literacy", label: "Digital Literacy", icon: BookOpen },
    { id: "engagement", label: "Civic Engagement", icon: Vote },
    { id: "payments", label: "Payments & UPI", icon: CreditCard },
    { id: "helpline", label: "Helpline & Support", icon: Phone },
    { id: "language", label: "Language Settings", icon: Languages },
    { id: "feedback", label: "Feedback & Support", icon: MessageSquare },
    { id: "social-impact", label: "Social Impact", icon: Trophy },
    { id: "offline", label: "Offline Mode", icon: WifiOff },
  ]

  const businessMenuItems = [
    { id: "dashboard", label: "Business Dashboard", icon: Home },
    { id: "directory", label: "Directory Management", icon: Building2 },
    { id: "events", label: "Event Listings", icon: Calendar },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "customers", label: "Customer Engagement", icon: Users },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "payments", label: "UPI & Payments", icon: CreditCard },
    { id: "b2g", label: "B2G Collaboration", icon: Building2 },
    { id: "offline", label: "Offline Mode", icon: WifiOff },
  ]

  const adminMenuItems = [
    { id: "dashboard", label: "Admin Dashboard", icon: Shield },
    { id: "users", label: "User Management", icon: Users },
    { id: "content", label: "Content Management", icon: FileText },
    { id: "analytics", label: "City Analytics", icon: BarChart3 },
    { id: "services", label: "Service Management", icon: Settings },
    { id: "notifications", label: "Notification Center", icon: Bell },
    { id: "offline", label: "Offline Mode", icon: WifiOff },
  ]

  const getMenuItems = () => {
    if (hasRole(user, ["admin"])) return adminMenuItems
    if (hasRole(user, ["business"])) return businessMenuItems
    return citizenMenuItems
  }

  const menuItems = getMenuItems()

  return (
    <div
      className={cn("pb-12 border-r bg-sidebar transition-all duration-300", isOpen ? "w-64" : "w-0 overflow-hidden")}
    >
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-sidebar-foreground">Digital Bharat</h2>
              <Badge variant="outline" className="text-xs bg-orange-100 text-orange-800 border-orange-200">
                Digital India
              </Badge>
            </div>
          </div>
        </div>
        <div className="px-3">
          <ScrollArea className="h-[calc(100vh-8rem)]">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => onSectionChange(item.id)}
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
