// Service for Product operations - Ready to connect to backend API
import { mockProducts } from "./mockData"

// Simulated API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// In-memory storage for products (simulates database)
const products = [...mockProducts]
let nextId = Math.max(...products.map((p) => p.id)) + 1

export const productService = {
  // Get all products
  async getAll() {
    await delay(300)
    return { success: true, data: products }
  },

  // Get product by ID
  async getById(id) {
    await delay(200)
    const product = products.find((p) => p.id === Number.parseInt(id))
    if (!product) {
      return { success: false, error: "Producto no encontrado" }
    }
    return { success: true, data: product }
  },

  // Get products by category
  async getByCategory(categoryId) {
    await delay(300)
    const filtered = products.filter((p) => p.category === Number.parseInt(categoryId))
    return { success: true, data: filtered }
  },

  // Search products
  async search(query) {
    await delay(300)
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()),
    )
    return { success: true, data: filtered }
  },

  // Create new product
  async create(productData) {
    await delay(400)
    const newProduct = {
      id: nextId++,
      ...productData,
      createdAt: new Date().toISOString().split("T")[0],
    }
    products.push(newProduct)
    return { success: true, data: newProduct }
  },

  // Update product
  async update(id, productData) {
    await delay(400)
    const index = products.findIndex((p) => p.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Producto no encontrado" }
    }
    products[index] = { ...products[index], ...productData }
    return { success: true, data: products[index] }
  },

  // Delete product
  async delete(id) {
    await delay(300)
    const index = products.findIndex((p) => p.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Producto no encontrado" }
    }
    products.splice(index, 1)
    return { success: true }
  },

  // Update stock
  async updateStock(id, quantity) {
    await delay(300)
    const index = products.findIndex((p) => p.id === Number.parseInt(id))
    if (index === -1) {
      return { success: false, error: "Producto no encontrado" }
    }
    products[index].stock = quantity
    return { success: true, data: products[index] }
  },
}

// To connect to real backend, replace the functions above with:
/*
export const productService = {
  async getAll() {
    const response = await fetch('/api/products')
    return await response.json()
  },
  
  async getById(id) {
    const response = await fetch(`/api/products/${id}`)
    return await response.json()
  },
  
  async getByCategory(categoryId) {
    const response = await fetch(`/api/products?category=${categoryId}`)
    return await response.json()
  },
  
  async search(query) {
    const response = await fetch(`/api/products/search?q=${query}`)
    return await response.json()
  },
  
  async create(productData) {
    const response = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    })
    return await response.json()
  },
  
  async update(id, productData) {
    const response = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    })
    return await response.json()
  },
  
  async delete(id) {
    const response = await fetch(`/api/products/${id}`, {
      method: 'DELETE'
    })
    return await response.json()
  },
  
  async updateStock(id, quantity) {
    const response = await fetch(`/api/products/${id}/stock`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity })
    })
    return await response.json()
  }
}
*/
