import { apiRequest } from "../config/api"

export const saleService = {
  // Get all sales
  async getAll() {
    return await apiRequest("/sales")
  },

  // Get sale by ID
  async getById(id) {
    return await apiRequest(`/sales/${id}`)
  },

  // Get sales by client
  async getByClient(clientId) {
    return await apiRequest(`/sales?clientId=${clientId}`)
  },

  // Get sales by date range
  async getByDateRange(startDate, endDate) {
    return await apiRequest(`/sales?startDate=${startDate}&endDate=${endDate}`)
  },

  // Create new sale
  async create(saleData) {
    return await apiRequest("/sales", {
      method: "POST",
      body: JSON.stringify(saleData),
    })
  },

  // Update sale status
  async updateStatus(id, status) {
    return await apiRequest(`/sales/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    })
  },

  // Get sales statistics
  async getStatistics() {
    return await apiRequest("/sales/statistics")
  },
}
