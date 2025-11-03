// Service for Category operations - Ready to connect to backend API
import { mockCategories } from "./mockData"

// Simulated API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// In-memory storage for categories (simulates database)
const categories = [...mockCategories]
let nextId = Math.max(...categories.map((c) => c.id)) + 1

export const categoryService = {
  // Get all categories
  async getAll() {
    await delay(300)
    return { success: true, data: categories }
  },

  // Get category by ID
  async getById(id) {
    await delay(200)
    const category = categories.find((c) => c.id === Number.parseInt(id))
    if (!category) {
      return { success: false, error: "Categoría no encontrada" }
    }
    return { success: true, data: category }
  },

  // Create new category
  async create(categoryData) {
    await delay(400)
    const newCategory = {
      id: nextId++,
      ...categoryData,
      createdAt: new Date().toISOString().split("T")[0],
    }
    categories.push(newCategory)
    return { success: true, data: newCategory }
  },

  // Update category
  async update(id, categoryData) {
    await delay(400)
    const index = categories.findIndex((c) => c.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Categoría no encontrada" }
    }
    categories[index] = { ...categories[index], ...categoryData }
    return { success: true, data: categories[index] }
  },

  // Delete category
  async delete(id) {
    await delay(300)
    const index = categories.findIndex((c) => c.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Categoría no encontrada" }
    }
    categories.splice(index, 1)
    return { success: true }
  },
}

// To connect to real backend, replace the functions above with:
/*
export const categoryService = {
  async getAll() {
    const response = await fetch('/api/categories')
    return await response.json()
  },
  
  async getById(id) {
    const response = await fetch(`/api/categories/${id}`)
    return await response.json()
  },
  
  async create(categoryData) {
    const response = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(categoryData)
    })
    return await response.json()
  },
  
  async update(id, categoryData) {
    const response = await fetch(`/api/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(categoryData)
    })
    return await response.json()
  },
  
  async delete(id) {
    const response = await fetch(`/api/categories/${id}`, {
      method: 'DELETE'
    })
    return await response.json()
  }
}
*/
