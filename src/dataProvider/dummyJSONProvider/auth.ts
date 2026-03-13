import { AxiosResponse } from 'axios'
import { apiClient } from './apiClient'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  user: {
    id: number
    username: string
    email: string
    firstName: string
    lastName: string
    gender: string
    image: string
  }
}

export const AuthApi = {
  login: async (params: LoginParams): Promise<LoginResponse> => {
    const response: AxiosResponse<LoginResponse> = await apiClient.post(
      '/auth/login',
      params
    )

    return response.data
  },
}