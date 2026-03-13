export interface Notification {
  id: string
  type: "government_scheme" | "festival" | "emergency" | "transport" | "civic"
  title: string
  message: string
  language: string
  priority: "low" | "medium" | "high" | "critical"
  targetAudience: string[]
  location?: {
    state: string
    district?: string
    city?: string
  }
  createdAt: Date
  expiresAt?: Date
  actionUrl?: string
  read: boolean
}

export const notificationTemplates = {
  government_schemes: {
    en: {
      title: "New Government Scheme Available",
      message: 'A new government scheme "{schemeName}" is now available for {targetGroup}. Apply before {deadline}.',
    },
    hi: {
      title: "नई सरकारी योजना उपलब्ध",
      message: 'एक नई सरकारी योजना "{schemeName}" अब {targetGroup} के लिए उपलब्ध है। {deadline} से पहले आवेदन करें।',
    },
  },
  festivals: {
    en: {
      title: "Festival Celebration",
      message: "{festivalName} celebrations are happening in your area. Check local events and road closures.",
    },
    hi: {
      title: "त्योहार मनाना",
      message: "आपके क्षेत्र में {festivalName} का जश्न हो रहा है। स्थानीय कार्यक्रम और सड़क बंद की जांच करें।",
    },
  },
  emergency: {
    en: {
      title: "Emergency Alert",
      message: "URGENT: {alertType} in {location}. Follow safety guidelines and contact emergency services if needed.",
    },
    hi: {
      title: "आपातकालीन चेतावनी",
      message:
        "तत्काल: {location} में {alertType}। सुरक्षा दिशानिर्देशों का पालन करें और आवश्यकता पड़ने पर आपातकालीन सेवाओं से संपर्क करें।",
    },
  },
}

export const createNotification = (
  type: Notification["type"],
  data: any,
  language = "en",
  location?: Notification["location"],
): Notification => {
  const template = notificationTemplates[type][language as keyof (typeof notificationTemplates)[typeof type]]

  let title = template.title
  let message = template.message

  // Replace placeholders with actual data
  Object.keys(data).forEach((key) => {
    title = title.replace(`{${key}}`, data[key])
    message = message.replace(`{${key}}`, data[key])
  })

  return {
    id: Math.random().toString(36).substr(2, 9),
    type,
    title,
    message,
    language,
    priority: type === "emergency" ? "critical" : "medium",
    targetAudience: ["citizen"],
    location,
    createdAt: new Date(),
    read: false,
  }
}

export const sendPushNotification = async (notification: Notification) => {
  // In a real implementation, this would integrate with FCM or similar service

  // Store notification in localStorage for demo
  const existingNotifications = JSON.parse(localStorage.getItem("notifications") || "[]")
  existingNotifications.unshift(notification)
  localStorage.setItem("notifications", JSON.stringify(existingNotifications.slice(0, 50)))

  // Trigger browser notification if permission granted
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(notification.title, {
      body: notification.message,
      icon: "/favicon.ico",
      badge: "/favicon.ico",
    })
  }
}

export const requestNotificationPermission = async () => {
  if ("Notification" in window) {
    const permission = await Notification.requestPermission()
    return permission === "granted"
  }
  return false
}

export const getNotifications = (): Notification[] => {
  return JSON.parse(localStorage.getItem("notifications") || "[]")
}

export const markNotificationAsRead = (id: string) => {
  const notifications = getNotifications()
  const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
  localStorage.setItem("notifications", JSON.stringify(updated))
}
