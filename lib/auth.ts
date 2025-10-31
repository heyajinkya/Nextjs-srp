"use client"

import type { User } from "@/types"

const USERS_STORAGE_KEY = "srp-users"
const CURRENT_USER_STORAGE_KEY = "srp-current-user"

export function getUsersFromStorage(): User[] {
  if (typeof window === "undefined") return []
  try {
    const users = localStorage.getItem(USERS_STORAGE_KEY)
    return users ? JSON.parse(users) : []
  } catch {
    return []
  }
}

export function saveUsersToStorage(users: User[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

export function getCurrentUserFromStorage(): User | null {
  if (typeof window === "undefined") return null
  try {
    const user = localStorage.getItem(CURRENT_USER_STORAGE_KEY)
    return user ? JSON.parse(user) : null
  } catch {
    return null
  }
}

export function saveCurrentUserToStorage(user: User | null): void {
  if (typeof window === "undefined") return
  if (user) {
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY)
  }
}

export function hashPassword(password: string): string {
  // Simple hash for demonstration - in production use proper bcrypt
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36)
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}

export function login(email: string, password: string): User {
  const users = getUsersFromStorage()
  const user = users.find((u) => u.email === email)

  if (!user) {
    throw new Error("User not found")
  }

  if (!verifyPassword(password, user.password)) {
    throw new Error("Invalid password")
  }

  saveCurrentUserToStorage(user)
  return user
}

export function signup(email: string, password: string, role: "admin" | "viewer"): User {
  const users = getUsersFromStorage()

  if (users.some((u) => u.email === email)) {
    throw new Error("User already exists")
  }

  const newUser: User = {
    id: Date.now().toString(),
    email,
    password: hashPassword(password),
    role,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  saveUsersToStorage(users)
  saveCurrentUserToStorage(newUser)

  return newUser
}

export function logout(): void {
  saveCurrentUserToStorage(null)
}
