import axios, { AxiosInstance, AxiosError } from 'axios'
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  Product,
  ProductListResponse,
  ProductQueryParameters,
  Category,
  Cart,
  AddToCartRequest,
  Order,
  CreateOrderRequest,
  OrderListResponse,
  Review,
  CreateReviewRequest,
  Address,
  CreateAddressRequest,
  User,
} from '@/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getToken()
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor to handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          this.removeToken()
          if (typeof window !== 'undefined') {
            window.location.href = '/login'
          }
        }
        return Promise.reject(error)
      }
    )
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token')
    }
    return null
  }

  private setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token)
    }
  }

  private removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
    }
  }

  // Auth endpoints
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', data)
    this.setToken(response.data.token)
    return response.data
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', data)
    this.setToken(response.data.token)
    return response.data
  }

  logout(): void {
    this.removeToken()
  }

  async getProfile(): Promise<User> {
    const response = await this.client.get<User>('/auth/profile')
    return response.data
  }

  async updateProfile(data: { firstName: string; lastName: string; phoneNumber?: string }): Promise<User> {
    const response = await this.client.put<User>('/auth/profile', data)
    return response.data
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await this.client.post('/auth/change-password', { currentPassword, newPassword })
  }

  // Product endpoints
  async getProducts(params?: ProductQueryParameters): Promise<ProductListResponse> {
    const response = await this.client.get<ProductListResponse>('/products', { params })
    return response.data
  }

  async getProduct(id: number): Promise<Product> {
    const response = await this.client.get<Product>(`/products/${id}`)
    return response.data
  }

  async createProduct(data: any): Promise<Product> {
    const response = await this.client.post<Product>('/products', data)
    return response.data
  }

  async updateProduct(id: number, data: any): Promise<Product> {
    const response = await this.client.put<Product>(`/products/${id}`, data)
    return response.data
  }

  async deleteProduct(id: number): Promise<void> {
    await this.client.delete(`/products/${id}`)
  }

  // Category endpoints
  async getCategories(): Promise<Category[]> {
    const response = await this.client.get<Category[]>('/categories')
    return response.data
  }

  async getCategory(id: number): Promise<Category> {
    const response = await this.client.get<Category>(`/categories/${id}`)
    return response.data
  }

  // Cart endpoints
  async getCart(): Promise<Cart> {
    const response = await this.client.get<Cart>('/cart')
    return response.data
  }

  async addToCart(data: AddToCartRequest): Promise<Cart> {
    const response = await this.client.post<Cart>('/cart/items', data)
    return response.data
  }

  async updateCartItem(cartItemId: number, quantity: number): Promise<Cart> {
    const response = await this.client.put<Cart>(`/cart/items/${cartItemId}`, { quantity })
    return response.data
  }

  async removeFromCart(cartItemId: number): Promise<Cart> {
    const response = await this.client.delete<Cart>(`/cart/items/${cartItemId}`)
    return response.data
  }

  async clearCart(): Promise<void> {
    await this.client.delete('/cart')
  }

  // Order endpoints
  async createOrder(data: CreateOrderRequest): Promise<Order> {
    const response = await this.client.post<Order>('/orders', data)
    return response.data
  }

  async getOrders(page = 1, pageSize = 10): Promise<OrderListResponse> {
    const response = await this.client.get<OrderListResponse>('/orders', {
      params: { page, pageSize },
    })
    return response.data
  }

  async getOrder(id: number): Promise<Order> {
    const response = await this.client.get<Order>(`/orders/${id}`)
    return response.data
  }

  async updateOrderStatus(id: number, status: string): Promise<Order> {
    const response = await this.client.patch<Order>(`/orders/${id}/status`, { status })
    return response.data
  }

  // Review endpoints
  async getProductReviews(productId: number): Promise<Review[]> {
    const response = await this.client.get<Review[]>(`/reviews/product/${productId}`)
    return response.data
  }

  async createReview(data: CreateReviewRequest): Promise<Review> {
    const response = await this.client.post<Review>('/reviews', data)
    return response.data
  }

  async updateReview(id: number, data: Partial<CreateReviewRequest>): Promise<Review> {
    const response = await this.client.put<Review>(`/reviews/${id}`, data)
    return response.data
  }

  async deleteReview(id: number): Promise<void> {
    await this.client.delete(`/reviews/${id}`)
  }

  // Address endpoints
  async getAddresses(): Promise<Address[]> {
    const response = await this.client.get<Address[]>('/addresses')
    return response.data
  }

  async getAddress(id: number): Promise<Address> {
    const response = await this.client.get<Address>(`/addresses/${id}`)
    return response.data
  }

  async createAddress(data: CreateAddressRequest): Promise<Address> {
    const response = await this.client.post<Address>('/addresses', data)
    return response.data
  }

  async updateAddress(id: number, data: CreateAddressRequest): Promise<Address> {
    const response = await this.client.put<Address>(`/addresses/${id}`, data)
    return response.data
  }

  async deleteAddress(id: number): Promise<void> {
    await this.client.delete(`/addresses/${id}`)
  }

  async setDefaultAddress(id: number): Promise<Address> {
    const response = await this.client.post<Address>(`/addresses/${id}/set-default`)
    return response.data
  }
}

export const api = new ApiClient()
