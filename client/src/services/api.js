// API Service for Maxwell.ai
// Handles all communication with the server API

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

class ApiService {
  constructor() {
    this.baseUrl = API_BASE_URL
    this.token = null
  }

  // Set authentication token (from federation)
  setToken(token) {
    this.token = token
  }

  // Clear authentication token
  clearToken() {
    this.token = null
  }

  // Make authenticated request
  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`
    const headers = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...options.headers,
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(error.message || `HTTP error ${response.status}`)
      }

      return response.json()
    } catch (error) {
      console.error(`API Error [${endpoint}]:`, error)
      throw error
    }
  }

  // GET request
  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' })
  }

  // POST request
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // PUT request
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' })
  }

  // ==================
  // Laws API
  // ==================

  async getLaws() {
    return this.get('/laws')
  }

  async getLawById(id) {
    return this.get(`/laws/${id}`)
  }

  async getLawsByCategory(category) {
    return this.get(`/laws/category/${category}`)
  }

  // ==================
  // Assessment API
  // ==================

  async submitAssessment(userId, answers) {
    return this.post('/assessment/submit', { userId, answers })
  }

  // ==================
  // Dashboard API
  // ==================

  async getDashboard(userId) {
    return this.get(`/dashboard/${userId}`)
  }

  // ==================
  // Insights API
  // ==================

  async generateInsights(userId, context = {}) {
    return this.post('/insights/generate', { userId, context })
  }

  // ==================
  // Auth API (Federation)
  // ==================

  async validateToken(token) {
    return this.post('/auth/validate-token', { token })
  }

  async refreshToken(refreshToken) {
    return this.post('/auth/refresh', { refreshToken })
  }

  async getSession() {
    return this.get('/auth/session')
  }

  async logout() {
    return this.post('/auth/logout', {})
  }

  // ==================
  // Health Check
  // ==================

  async healthCheck() {
    return this.get('/health')
  }
}

// Export singleton instance
export const api = new ApiService()
export default api
