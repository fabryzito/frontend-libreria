// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

// Helper function to handle API requests with credentials (cookies)
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`

  const config = {
    ...options,
    credentials: "include", // Include cookies in requests
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Error en la petición")
    }

    return data
  } catch (error) {
    console.error("API Error:", error)
    throw error
  }
}

export default API_BASE_URL
