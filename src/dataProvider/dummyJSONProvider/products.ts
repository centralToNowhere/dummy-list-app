// dataProvider/products.ts
import { AxiosResponse } from 'axios'
import { apiClient } from './apiClient'

export interface FetchProductsParams {
  skip?: number
  limit?: number
  query?: string
  sortBy?: string | null
  sortOrder?: 'asc' | 'desc' | null
  signal?: AbortSignal
}

export interface FetchProductsResponse {
  products: Array<{
    id: number
    title: string
    category?: string
    brand?: string
    sku?: string
    rating: number
    price: number
    thumbnail?: string
  }>
  total: number
}

const ProductsApi = {
  fetchProducts: async (params: FetchProductsParams): Promise<FetchProductsResponse> => {
    const { skip = 0, limit = 20, query, sortBy, sortOrder, signal } = params

    let url = `/products?limit=${limit}&skip=${skip}`

    if (query) {
      url = `/products/search?q=${query}&limit=${limit}&skip=${skip}`
    }

    if (sortBy) {
      url += `&sortBy=${sortBy}&order=${sortOrder || 'asc'}`
    }

    const response: AxiosResponse<FetchProductsResponse> = await apiClient.get(url, { signal })
    return response.data
  },
}

export default ProductsApi;