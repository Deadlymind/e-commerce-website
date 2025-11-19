import {
  User,
  LoginResponse,
  RegisterResponse,
  Category,
  ProductList,
  ProductDetail,
  PaginatedResponse,
  Order,
  CreateOrderRequest,
  Address,
} from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public data: any
  ) {
    super(`API Error: ${status} ${statusText}`)
    this.name = 'ApiError'
  }
}

async function fetchWithAuth(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  // Handle token refresh on 401
  if (response.status === 401 && token) {
    const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null

    if (refreshToken) {
      try {
        const refreshResponse = await fetch(`${API_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh: refreshToken }),
        })

        if (refreshResponse.ok) {
          const data = await refreshResponse.json()
          localStorage.setItem('accessToken', data.access)

          // Retry original request
          headers['Authorization'] = `Bearer ${data.access}`
          return fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
          })
        }
      } catch (error) {
        // Refresh failed, clear tokens
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        window.location.href = '/auth/login'
      }
    }
  }

  return response
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new ApiError(response.status, response.statusText, data)
  }

  return response.json()
}

// Auth API
export const authApi = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    return handleResponse<LoginResponse>(response)
  },

  async register(data: {
    email: string
    username: string
    password: string
    password2: string
    first_name?: string
    last_name?: string
    phone?: string
  }): Promise<RegisterResponse> {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return handleResponse<RegisterResponse>(response)
  },

  async getCurrentUser(): Promise<User> {
    const response = await fetchWithAuth('/auth/me')
    return handleResponse<User>(response)
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await fetchWithAuth('/auth/me', {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
    return handleResponse<User>(response)
  },
}

// Categories API
export const categoriesApi = {
  async list(): Promise<Category[]> {
    const response = await fetch(`${API_URL}/categories/`)
    return handleResponse<Category[]>(response)
  },

  async get(slug: string): Promise<Category> {
    const response = await fetch(`${API_URL}/categories/${slug}/`)
    return handleResponse<Category>(response)
  },
}

// Products API
export const productsApi = {
  async list(params?: {
    page?: number
    category?: string
    search?: string
    min_price?: number
    max_price?: number
    ordering?: string
    in_stock?: boolean
  }): Promise<PaginatedResponse<ProductList>> {
    const queryParams = new URLSearchParams()

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString())
        }
      })
    }

    const queryString = queryParams.toString()
    const url = queryString ? `/products/?${queryString}` : '/products/'

    const response = await fetch(`${API_URL}${url}`)
    return handleResponse<PaginatedResponse<ProductList>>(response)
  },

  async get(slug: string): Promise<ProductDetail> {
    const response = await fetch(`${API_URL}/products/${slug}/`)
    return handleResponse<ProductDetail>(response)
  },
}

// Orders API
export const ordersApi = {
  async list(): Promise<Order[]> {
    const response = await fetchWithAuth('/orders/')
    return handleResponse<Order[]>(response)
  },

  async get(id: number): Promise<Order> {
    const response = await fetchWithAuth(`/orders/${id}/`)
    return handleResponse<Order>(response)
  },

  async create(data: CreateOrderRequest): Promise<Order> {
    const response = await fetchWithAuth('/orders/create', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return handleResponse<Order>(response)
  },
}

// Addresses API
export const addressesApi = {
  async list(): Promise<Address[]> {
    const response = await fetchWithAuth('/addresses/')
    return handleResponse<Address[]>(response)
  },

  async create(data: Omit<Address, 'id' | 'created_at' | 'updated_at'>): Promise<Address> {
    const response = await fetchWithAuth('/addresses/', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return handleResponse<Address>(response)
  },

  async update(id: number, data: Partial<Address>): Promise<Address> {
    const response = await fetchWithAuth(`/addresses/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
    return handleResponse<Address>(response)
  },

  async delete(id: number): Promise<void> {
    const response = await fetchWithAuth(`/addresses/${id}/`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new ApiError(response.status, response.statusText, {})
    }
  },
}

export { ApiError }
