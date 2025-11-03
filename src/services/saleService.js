// Service for Sale operations - Ready to connect to backend API
import { mockSales } from "./mockData"

// Simulated API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// In-memory storage for sales (simulates database)
const sales = [...mockSales]
let nextId = Math.max(...sales.map((s) => s.id)) + 1

export const saleService = {
  // Get all sales
  async getAll() {
    await delay(300)
    return { success: true, data: sales }
  },

  // Get sale by ID
  async getById(id) {
    await delay(200)
    const sale = sales.find((s) => s.id === Number.parseInt(id))
    if (!sale) {
      return { success: false, error: "Venta no encontrada" }
    }
    return { success: true, data: sale }
  },

  // Get sales by client
  async getByClient(clientId) {
    await delay(300)
    const filtered = sales.filter((s) => s.clientId === Number.parseInt(clientId))
    return { success: true, data: filtered }
  },

  // Get sales by date range
  async getByDateRange(startDate, endDate) {
    await delay(300)
    const filtered = sales.filter((s) => s.date >= startDate && s.date <= endDate)
    return { success: true, data: filtered }
  },

  // Create new sale
  async create(saleData) {
    await delay(400)
    const newSale = {
      id: nextId++,
      ...saleData,
      date: new Date().toISOString().split("T")[0],
      status: "completed",
    }
    sales.push(newSale)
    return { success: true, data: newSale }
  },

  // Update sale status
  async updateStatus(id, status) {
    await delay(300)
    const index = sales.findIndex((s) => s.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Venta no encontrada" }
    }
    sales[index].status = status
    return { success: true, data: sales[index] }
  },

  // Get sales statistics
  async getStatistics() {
    await delay(300)
    const totalSales = sales.length
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0)
    const completedSales = sales.filter((s) => s.status === "completed").length
    const pendingSales = sales.filter((s) => s.status === "pending").length

    return {
      success: true,
      data: {
        totalSales,
        totalRevenue,
        completedSales,
        pendingSales,
        averageSale: totalSales > 0 ? totalRevenue / totalSales : 0,
      },
    }
  },
}
