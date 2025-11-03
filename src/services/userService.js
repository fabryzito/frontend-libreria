// Service for User operations - Ready to connect to backend API
import { mockUsers } from "./mockData"

// Simulated API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// In-memory storage for users (simulates database)
const users = [...mockUsers]
let nextId = Math.max(...users.map((u) => u.id)) + 1

export const userService = {
  // Get all users
  async getAll() {
    await delay(300)
    return { success: true, data: users }
  },

  // Get user by ID
  async getById(id) {
    await delay(200)
    const user = users.find((u) => u.id === Number.parseInt(id))
    if (!user) {
      return { success: false, error: "Usuario no encontrado" }
    }
    return { success: true, data: user }
  },

  // Get users by role
  async getByRole(role) {
    await delay(300)
    const filtered = users.filter((u) => u.role === role)
    return { success: true, data: filtered }
  },

  // Create new user
  async create(userData) {
    await delay(400)

    // Check if email already exists
    if (users.some((u) => u.email === userData.email)) {
      return { success: false, error: "El email ya está registrado" }
    }

    const newUser = {
      id: nextId++,
      ...userData,
      createdAt: new Date().toISOString().split("T")[0],
      status: "active",
    }
    users.push(newUser)
    return { success: true, data: newUser }
  },

  // Update user
  async update(id, userData) {
    await delay(400)
    const index = users.findIndex((u) => u.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Usuario no encontrado" }
    }

    // Check if email is being changed and already exists
    if (userData.email && userData.email !== users[index].email) {
      if (users.some((u) => u.email === userData.email)) {
        return { success: false, error: "El email ya está registrado" }
      }
    }

    users[index] = { ...users[index], ...userData }
    return { success: true, data: users[index] }
  },

  // Delete user
  async delete(id) {
    await delay(300)
    const index = users.findIndex((u) => u.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Usuario no encontrado" }
    }
    users.splice(index, 1)
    return { success: true }
  },

  // Toggle user status
  async toggleStatus(id) {
    await delay(300)
    const index = users.findIndex((u) => u.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Usuario no encontrado" }
    }
    users[index].status = users[index].status === "active" ? "inactive" : "active"
    return { success: true, data: users[index] }
  },
}
