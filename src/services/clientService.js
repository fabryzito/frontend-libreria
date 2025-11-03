// Service for Client operations - Ready to connect to backend API
import { mockClients } from "./mockData"

// Simulated API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// In-memory storage for clients (simulates database)
const clients = [...mockClients]
let nextId = Math.max(...clients.map((c) => c.id)) + 1

export const clientService = {
  // Get all clients
  async getAll() {
    await delay(300)
    return { success: true, data: clients }
  },

  // Get client by ID
  async getById(id) {
    await delay(200)
    const client = clients.find((c) => c.id === Number.parseInt(id))
    if (!client) {
      return { success: false, error: "Cliente no encontrado" }
    }
    return { success: true, data: client }
  },

  // Search clients
  async search(query) {
    await delay(300)
    const filtered = clients.filter(
      (c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.lastName.toLowerCase().includes(query.toLowerCase()) ||
        c.dni.toLowerCase().includes(query.toLowerCase()) ||
        c.email.toLowerCase().includes(query.toLowerCase()),
    )
    return { success: true, data: filtered }
  },

  // Create new client
  async create(clientData) {
    await delay(400)

    // Check if DNI or email already exists
    if (clients.some((c) => c.dni === clientData.dni)) {
      return { success: false, error: "El DNI ya está registrado" }
    }
    if (clients.some((c) => c.email === clientData.email)) {
      return { success: false, error: "El email ya está registrado" }
    }

    const newClient = {
      id: nextId++,
      ...clientData,
      createdAt: new Date().toISOString().split("T")[0],
    }
    clients.push(newClient)
    return { success: true, data: newClient }
  },

  // Update client
  async update(id, clientData) {
    await delay(400)
    const index = clients.findIndex((c) => c.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Cliente no encontrado" }
    }

    // Check if DNI is being changed and already exists
    if (clientData.dni && clientData.dni !== clients[index].dni) {
      if (clients.some((c) => c.dni === clientData.dni)) {
        return { success: false, error: "El DNI ya está registrado" }
      }
    }

    // Check if email is being changed and already exists
    if (clientData.email && clientData.email !== clients[index].email) {
      if (clients.some((c) => c.email === clientData.email)) {
        return { success: false, error: "El email ya está registrado" }
      }
    }

    clients[index] = { ...clients[index], ...clientData }
    return { success: true, data: clients[index] }
  },

  // Delete client
  async delete(id) {
    await delay(300)
    const index = clients.findIndex((c) => c.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Cliente no encontrado" }
    }
    clients.splice(index, 1)
    return { success: true }
  },
}
