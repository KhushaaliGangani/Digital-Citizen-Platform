// Authentication and role management utilities
export type UserRole = "citizen" | "business" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  verified: boolean
  createdAt: Date
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Mock authentication - in production, integrate with your auth provider
export const mockUsers: User[] = [
  {
    id: "1",
    email: "john.citizen@email.com",
    name: "John Citizen",
    role: "citizen",
    verified: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    email: "sarah.business@email.com",
    name: "Sarah Business Owner",
    role: "business",
    verified: true,
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "3",
    email: "admin@cityportal.gov",
    name: "City Administrator",
    role: "admin",
    verified: true,
    createdAt: new Date("2024-01-01"),
  },
]

export const getCurrentUser = (): User | null => {
  // In production, get from secure session/token
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("currentUser")
    return stored ? JSON.parse(stored) : null
  }
  return null
}

export const login = async (email: string, password: string): Promise<User> => {
  // Mock login - replace with real authentication
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const user = mockUsers.find((u) => u.email === email)
  if (!user) {
    throw new Error("Invalid credentials")
  }

  if (typeof window !== "undefined") {
    localStorage.setItem("currentUser", JSON.stringify(user))
  }

  return user
}

export const logout = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("currentUser")
  }
}

export const hasRole = (user: User | null, roles: UserRole[]): boolean => {
  return user ? roles.includes(user.role) : false
}
