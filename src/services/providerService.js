// Service for Provider operations - Ready to connect to backend API
import { mockProviders } from "./mockData"

// Simulated API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// In-memory storage for providers (simulates database)
const providers = [...mockProviders]
let nextId = Math.max(...providers.map((p) => p.id)) + 1

export const providerService = {
  // Get all providers
  async getAll() {
    await delay(300)
    return { success: true, data: providers }
  },

  // Get provider by ID
  async getById(id) {
    await delay(200)
    const provider = providers.find((p) => p.id === Number.parseInt(id))
    if (!provider) {
      return { success: false, error: "Proveedor no encontrado" }
    }
    return { success: true, data: provider }
  },

  // Create new provider
  async create(providerData) {
    await delay(400)
    const newProvider = {
      id: nextId++,
      ...providerData,
      createdAt: new Date().toISOString().split("T")[0],
    }
    providers.push(newProvider)
    return { success: true, data: newProvider }
  },

  // Update provider
  async update(id, providerData) {
    await delay(400)
    const index = providers.findIndex((p) => p.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Proveedor no encontrado" }
    }
    providers[index] = { ...providers[index], ...providerData }
    return { success: true, data: providers[index] }
  },

  // Delete provider
  async delete(id) {
    await delay(300)
    const index = providers.findIndex((p) => p.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Proveedor no encontrado" }
    }
    providers.splice(index, 1)
    return { success: true }
  },
}

// To connect to real backend, replace the functions above with:
/*
export const providerService = {
  async getAll() {
    const response = await fetch('/api/providers')
    return await response.json()
  },
  
  async getById(id) {
    const response = await fetch(`/api/providers/${id}`)
    return await response.json()
  },
  
  async create(providerData) {
    const response = await fetch('/api/providers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(providerData)
    })
    return await response.json()
  },
  
  async update(id, providerData) {
    const response = await fetch(`/api/providers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(providerData)
    })
    return await response.json()
  },
  
  async delete(id) {
    const response = await fetch(`/api/providers/${id}`, {
      method: 'DELETE'
    })
    return await response.json()
  }
}
*/
