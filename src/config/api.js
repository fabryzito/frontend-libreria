// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL;

export const apiRequest = async (endpoint, options = {}) => {
  // CORRECCIÓN: Si el endpoint no empieza con /api, se lo agregamos
  const formattedEndpoint = endpoint.startsWith("/api") ? endpoint : `/api${endpoint}`;
  const url = `${API_BASE_URL}${formattedEndpoint}`;

  const config = {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    // ... resto de tu código igual

    let data
    try {
      data = await response.json()
    } catch (e) {
      // If response is not JSON, create error object
      data = { success: false, error: response.statusText || "Error desconocido" }
    }

    if (!response.ok) {
      const error = new Error(data.error || data.message || "Error en la petición")
      error.response = data
      error.status = response.status
      throw error
    }

    return data
  } catch (error) {
    console.error("[v0] API Error:", error.message)
    return {
      success: false,
      error: error.response?.error || error.message || "Error en la conexión",
    }
  }
}

export { API_BASE_URL }
