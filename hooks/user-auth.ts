"use client"

import { useEffect, useState } from "react"
import type { User } from "@/types"
import { getCurrentUserFromStorage, login as authLogin, signup as authSignup, logout as authLogout } from "@/lib/auth"


export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUserFromStorage()
    setUser(currentUser)
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const user = authLogin(email, password)
      setUser(user)
    } catch (error) {
      throw error
    }
  }

  const signup = async (email: string, password: string, role: "admin" | "viewer") => {
    try {
      const user = authSignup(email, password, role)
      setUser(user)
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    authLogout()
    setUser(null)
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  }
}
