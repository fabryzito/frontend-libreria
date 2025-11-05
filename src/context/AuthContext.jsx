"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { apiRequest } from "../config/api"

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
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await apiRequest("/auth/me")
      if (response.success) {
        setUser(response.data)
      }
    } catch (error) {
      console.error("Auth check failed:", error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const response = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      })

      if (response.success) {
        setUser(response.data.user)
        return { success: true, user: response.data.user }
      }

      return { success: false, message: response.message || "Credenciales inválidas" }
    } catch (error) {
      return { success: false, message: error.message || "Error al iniciar sesión" }
    }
  }

  const logout = async () => {
    try {
      await apiRequest("/auth/logout", { method: "POST" })
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      setUser(null)
    }
  }

  const value = {
    user,
    login,
    logout,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
