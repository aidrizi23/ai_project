export interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  role: string
  phoneNumber?: string
  createdAt: string
}

export interface AuthResponse {
  userId: number
  email: string
  firstName: string
  lastName: string
  role: string
  token: string
  expiresAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  firstName: string
  lastName: string
  phoneNumber?: string
}

export interface Product {
  id: number
  name: string
  shortDescription?: string
  description?: string
  price: number
  compareAtPrice?: number
  sku: string
  stockQuantity: number
  isActive: boolean
  isFeatured: boolean
  mainImageUrl?: string
  categoryId?: number
  categoryName?: string
  averageRating: number
  reviewCount: number
  images: ProductImage[]
  createdAt: string
}

export interface ProductImage {
  id: number
  imageUrl: string
  displayOrder: number
  altText?: string
}

export interface ProductListResponse {
  products: Product[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ProductQueryParameters {
  search?: string
  categoryId?: number
  minPrice?: number
  maxPrice?: number
  isFeatured?: boolean
  sortBy?: string
  sortOrder?: string
  page?: number
  pageSize?: number
}

export interface Category {
  id: number
  name: string
  description?: string
  slug: string
  imageUrl?: string
  isActive: boolean
  displayOrder: number
  productCount: number
}

export interface CartItem {
  id: number
  productId: number
  productName: string
  productImageUrl?: string
  unitPrice: number
  quantity: number
  totalPrice: number
  stockQuantity: number
}

export interface Cart {
  id: number
  items: CartItem[]
  totalAmount: number
  totalItems: number
}

export interface AddToCartRequest {
  productId: number
  quantity: number
}

export interface Order {
  id: number
  orderNumber: string
  subTotal: number
  shippingCost: number
  tax: number
  totalAmount: number
  status: string
  paymentStatus: string
  paymentMethod?: string
  shippingAddress: ShippingAddress
  items: OrderItem[]
  createdAt: string
  shippedAt?: string
  deliveredAt?: string
}

export interface OrderItem {
  id: number
  productId: number
  productName: string
  productSKU?: string
  productImageUrl?: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface ShippingAddress {
  fullName: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
}

export interface CreateOrderRequest {
  shippingAddress: ShippingAddress
  paymentMethod?: string
  notes?: string
}

export interface OrderListResponse {
  orders: Order[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
}

export interface Review {
  id: number
  productId: number
  userId: number
  userName: string
  rating: number
  title: string
  comment: string
  isVerifiedPurchase: boolean
  createdAt: string
}

export interface CreateReviewRequest {
  productId: number
  rating: number
  title: string
  comment: string
}

export interface Address {
  id: number
  fullName: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
  isDefault: boolean
}

export interface CreateAddressRequest {
  fullName: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
  isDefault?: boolean
}
