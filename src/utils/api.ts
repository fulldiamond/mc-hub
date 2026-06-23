// src/utils/api.ts
import axios, { AxiosInstance } from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token if available
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const fetchWithCache = async <T,>(
  url: string,
  cacheTime: number = 300000 // 5 minutes default
): Promise<T> => {
  const cacheKey = `cache:${url}`
  const cached = typeof window !== 'undefined' ? localStorage.getItem(cacheKey) : null

  if (cached) {
    const { data, timestamp } = JSON.parse(cached)
    if (Date.now() - timestamp < cacheTime) {
      return data
    }
  }

  const response = await apiClient.get<T>(url)
  if (typeof window !== 'undefined') {
    localStorage.setItem(
      cacheKey,
      JSON.stringify({
        data: response.data,
        timestamp: Date.now(),
      })
    )
  }
  return response.data
}
