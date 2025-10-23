"use client"

import { useState, useEffect } from "react"
import {
  getAuthData,
  setAuthData,
  clearAuthData,
  loginUser,
  registerUser,
  type User,
  type AuthData,
} from "@/lib/auth/storage"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on mount
    const authData = getAuthData()
    if (authData) {
      setUser(authData.user)
    }
    setLoading(false)
  }, [])

  const login = (email: string, password: string) => {
    const result = loginUser(email, password)

    if (result.success && result.authData) {
      setAuthData(result.authData)
      setUser(result.authData.user)
      return { success: true }
    }

    return { success: false, error: result.error }
  }

  const register = (email: string, password: string, name: string, phone: string) => {
    const result = registerUser(email, password, name, phone)

    if (result.success && result.user) {
      const authData: AuthData = {
        user: result.user,
        token: `token_${Date.now()}`,
      }
      setAuthData(authData)
      setUser(result.user)
      return { success: true }
    }

    return { success: false, error: result.error }
  }

  const logout = () => {
    clearAuthData()
    setUser(null)
  }

  return {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  }
}
