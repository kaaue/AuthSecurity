// src/services/authService.js
import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
})

// Attach JWT token automatically to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const authService = {
  /**
   * POST /api/auth/register
   */
  register: async ({ fullName, email, password, confirmPassword }) => {
    const { data } = await api.post('/auth/register', {
      fullName,
      email,
      password,
      confirmPassword
    })
    return data
  },

  /**
   * POST /api/auth/login
   */
  login: async ({ email, password }) => {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  },

  /**
   * GET /api/auth/me  (requires Bearer token)
   */
  me: async () => {
    const { data } = await api.get('/auth/me')
    return data
  }
}

export default api
