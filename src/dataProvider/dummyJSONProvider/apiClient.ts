import axios from 'axios';
import { BASE_URL } from '@/env'

let token: string | null = null

export const setAuthToken = (value: string | null) => {
  token = value
}

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: false,
});

apiClient.interceptors.request.use((config) => {
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})