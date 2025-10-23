// Authentication storage utilities using localStorage

export interface User {
  id: string
  name: string
  email: string
  phone: string
  createdAt: string
}

export interface AuthData {
  user: User
  token: string
}

const AUTH_KEY = "boat_rental_auth"
const USERS_KEY = "boat_rental_users"

// Get current authenticated user
export function getAuthData(): AuthData | null {
  if (typeof window === "undefined") return null

  const data = localStorage.getItem(AUTH_KEY)
  if (!data) return null

  try {
    return JSON.parse(data)
  } catch {
    return null
  }
}

// Save auth data
export function setAuthData(data: AuthData): void {
  localStorage.setItem(AUTH_KEY, JSON.stringify(data))
}

// Remove auth data (logout)
export function clearAuthData(): void {
  localStorage.removeItem(AUTH_KEY)
}

// Get all registered users
function getAllUsers(): Record<string, { password: string; user: User }> {
  if (typeof window === "undefined") return {}

  const data = localStorage.getItem(USERS_KEY)
  if (!data) return {}

  try {
    return JSON.parse(data)
  } catch {
    return {}
  }
}

// Save all users
function saveAllUsers(users: Record<string, { password: string; user: User }>): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// Register new user
export function registerUser(
  email: string,
  password: string,
  name: string,
  phone: string,
): { success: boolean; error?: string; user?: User } {
  const users = getAllUsers()

  // Check if user already exists
  if (users[email]) {
    return { success: false, error: "Email já cadastrado" }
  }

  // Create new user
  const user: User = {
    id: `user_${Date.now()}`,
    email,
    name,
    phone,
    createdAt: new Date().toISOString(),
  }

  users[email] = { password, user }
  saveAllUsers(users)

  return { success: true, user }
}

// Login user
export function loginUser(email: string, password: string): { success: boolean; error?: string; authData?: AuthData } {
  const users = getAllUsers()
  const userData = users[email]

  if (!userData) {
    return { success: false, error: "Email não encontrado" }
  }

  if (userData.password !== password) {
    return { success: false, error: "Senha incorreta" }
  }

  const authData: AuthData = {
    user: userData.user,
    token: `token_${Date.now()}`,
  }

  return { success: true, authData }
}

// Check if user exists (for forgot password)
export function userExists(email: string): boolean {
  const users = getAllUsers()
  return !!users[email]
}

// Reset password
export function resetPassword(email: string, newPassword: string): { success: boolean; error?: string } {
  const users = getAllUsers()

  if (!users[email]) {
    return { success: false, error: "Email não encontrado" }
  }

  users[email].password = newPassword
  saveAllUsers(users)

  return { success: true }
}
