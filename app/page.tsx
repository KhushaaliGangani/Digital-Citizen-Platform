"use client"

import { useState, useEffect } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { CitizenDashboard } from "@/components/citizen/dashboard"
import { LocalBusinesses } from "@/components/citizen/local-businesses"
import { CommunityEvents } from "@/components/citizen/community-events"
import { PublicTransport } from "@/components/citizen/public-transport"
import { PaymentsUPI } from "@/components/citizen/payments-upi"
import { CivicEngagement } from "@/components/citizen/civic-engagement"
import { BusinessDashboard } from "@/components/business/dashboard"
import { DirectoryManagement } from "@/components/business/directory-management"
import { BusinessAnalytics } from "@/components/business/analytics"
import { BusinessEventListing } from "@/components/business/event-listing"
import { CustomerEngagement } from "@/components/business/customer-engagement"
import { AdminDashboard } from "@/components/admin/dashboard"
import { UserManagement } from "@/components/admin/user-management"
import { ContentManagement } from "@/components/admin/content-management"
import { CityAnalytics } from "@/components/admin/city-analytics"
import { NotificationCenter } from "@/components/notifications/notification-center"
import { PMGDISHAPortal } from "@/components/digital-literacy/pmgdisha-portal"
import { GovernmentServicesIndia } from "@/components/indian-services/government-services-india"
import { EmergencyServices } from "@/components/emergency/emergency-services"
import { LanguageManagement } from "@/components/language/language-management"
import { CitizenFeedbackSystem } from "@/components/citizen/feedback-system"
import { getCurrentUser, logout, type User, hasRole } from "@/lib/auth"
import AIChatbot from "@/components/ai/chatbot"
import SocialImpactScore from "@/components/citizen/social-impact-score"
import B2GCollaboration from "@/components/business/b2g-collaboration"
import OfflineMode from "@/components/offline/offline-mode"

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null)
  const [activeSection, setActiveSection] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    setIsLoading(false)
  }, [])

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser)
  }

  const handleLogout = () => {
    logout()
    setUser(null)
    setActiveSection("dashboard")
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const renderContent = () => {
    // Admin role content
    if (hasRole(user, ["admin"])) {
      if (activeSection === "dashboard") {
        return <AdminDashboard user={user} />
      }
      if (activeSection === "users") {
        return <UserManagement />
      }
      if (activeSection === "content") {
        return <ContentManagement />
      }
      if (activeSection === "analytics") {
        return <CityAnalytics />
      }
      if (activeSection === "notifications") {
        return <NotificationCenter />
      }
      if (activeSection === "services") {
        return <GovernmentServicesIndia />
      }
      if (activeSection === "chatbot") {
        return <AIChatbot userRole="admin" />
      }
      if (activeSection === "offline") {
        return <OfflineMode />
      }
    }

    // Business role content
    if (hasRole(user, ["business"])) {
      if (activeSection === "dashboard") {
        return <BusinessDashboard user={user} />
      }
      if (activeSection === "directory") {
        return <DirectoryManagement />
      }
      if (activeSection === "events") {
        return <BusinessEventListing />
      }
      if (activeSection === "analytics") {
        return <BusinessAnalytics />
      }
      if (activeSection === "customers") {
        return <CustomerEngagement />
      }
      if (activeSection === "notifications") {
        return <NotificationCenter />
      }
      if (activeSection === "payments") {
        return <PaymentsUPI />
      }
      if (activeSection === "b2g") {
        return <B2GCollaboration />
      }
      if (activeSection === "chatbot") {
        return <AIChatbot userRole="business" />
      }
      if (activeSection === "offline") {
        return <OfflineMode />
      }
    }

    // Citizen role content
    if (hasRole(user, ["citizen"])) {
      if (activeSection === "dashboard") {
        return <CitizenDashboard user={user} />
      }
      if (activeSection === "services") {
        return <GovernmentServicesIndia />
      }
      if (activeSection === "businesses") {
        return <LocalBusinesses />
      }
      if (activeSection === "events") {
        return <CommunityEvents />
      }
      if (activeSection === "transport") {
        return <PublicTransport />
      }
      if (activeSection === "emergency") {
        return <EmergencyServices />
      }
      if (activeSection === "notifications") {
        return <NotificationCenter />
      }
      if (activeSection === "digital-literacy") {
        return <PMGDISHAPortal />
      }
      if (activeSection === "engagement") {
        return <CivicEngagement />
      }
      if (activeSection === "payments") {
        return <PaymentsUPI />
      }
      if (activeSection === "helpline") {
        return <PMGDISHAPortal />
      }
      if (activeSection === "language") {
        return <LanguageManagement />
      }
      if (activeSection === "feedback") {
        return <CitizenFeedbackSystem />
      }
      if (activeSection === "social-impact") {
        return <SocialImpactScore />
      }
      if (activeSection === "chatbot") {
        return <AIChatbot userRole="citizen" />
      }
      if (activeSection === "offline") {
        return <OfflineMode />
      }
    }

    return (
      <div className="bg-card rounded-lg border p-6">
        <h2 className="text-xl font-semibold mb-4">
          {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)} Section
        </h2>
        <p className="text-muted-foreground">This section is under development. Please check back later for updates.</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={handleLogout} onToggleSidebar={toggleSidebar} />
      <div className="flex">
        <Sidebar user={user} activeSection={activeSection} onSectionChange={setActiveSection} isOpen={sidebarOpen} />
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </main>
      </div>
    </div>
  )
}
