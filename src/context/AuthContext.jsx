"use client"

import { createContext, useContext, useState, useEffect } from "react"

console.log("[v0] AuthContext loading...")

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log("[v0] AuthProvider checking localStorage...")
    // Check if user is logged in (from localStorage)
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      console.log("[v0] Found stored user:", storedUser)
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    console.log("[v0] Login attempt:", email)
    // Simulate API call - Replace with actual backend call
    const users = [
      { id: 1, email: "admin@libreria.com", password: "admin123", role: "admin", name: "Administrador" },
      { id: 2, email: "empleado@libreria.com", password: "empleado123", role: "employee", name: "Juan Pérez" },
      { id: 3, email: "cliente@libreria.com", password: "cliente123", role: "client", name: "María García" },
    ]

    const foundUser = users.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)
      localStorage.setItem("user", JSON.stringify(userWithoutPassword))
      return { success: true, user: userWithoutPassword }
    }

    return { success: false, message: "Credenciales inválidas" }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  const value = {
    user,
    login,
    logout,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
