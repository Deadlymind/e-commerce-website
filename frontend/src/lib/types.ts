// User & Auth Types
export interface User {
  id: number
  email: string
  username: string
  first_name: string
  last_name: string
  phone?: string
  date_joined: string
}

export interface AuthTokens {
  access: string
  refresh: string
}

export interface LoginResponse {
  access: string
  refresh: string
}

export interface RegisterResponse {
  user: User
  access: string
  refresh: string
}

export interface Address {
  id: number
  full_name: string
  street_address: string
  apartment?: string
  city: string
  state: string
  postal_code: string
  country: string
  phone: string
  is_default: boolean
  created_at: string
  updated_at: string
}

// Category Types
export interface Category {
  id: number
  name: string
  slug: string
  description?: string
  parent?: number
  children?: Category[]
  is_active: boolean
}

// Product Types
export interface ProductImage {
  id: number
  image: string
  alt_text?: string
  is_primary: boolean
  order: number
}

export interface ProductVariant {
  id: number
  name: string
  sku: string
  size?: string
  color?: string
  price_adjustment: string
  final_price: string
  stock: number
  is_in_stock: boolean
  is_active: boolean
}

export interface ProductList {
  id: number
  name: string
  slug: string
  short_description?: string
  price: string
  compare_at_price?: string
  category_name?: string
  primary_image?: string
  is_in_stock: boolean
  has_discount: boolean
  discount_percentage: number
  is_featured: boolean
}

export interface ProductDetail extends ProductList {
  description: string
  category?: Category
  stock: number
  sku?: string
  images: ProductImage[]
  variants: ProductVariant[]
  related_products: ProductList[]
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

// Order Types
export interface OrderItem {
  id: number
  product_name: string
  product_sku?: string
  variant_name?: string
  quantity: number
  unit_price: string
  line_total: string
}

export interface Order {
  id: number
  email: string
  status: 'PENDING' | 'PAID' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
  shipping_full_name: string
  shipping_street_address: string
  shipping_apartment?: string
  shipping_city: string
  shipping_state: string
  shipping_postal_code: string
  shipping_country: string
  shipping_phone: string
  subtotal: string
  shipping_cost: string
  tax: string
  total_amount: string
  customer_notes?: string
  is_guest_order: boolean
  items: OrderItem[]
  created_at: string
  updated_at: string
}

export interface CreateOrderItem {
  product_id: number
  variant_id?: number
  quantity: number
}

export interface CreateOrderRequest {
  email: string
  shipping_full_name: string
  shipping_street_address: string
  shipping_apartment?: string
  shipping_city: string
  shipping_state: string
  shipping_postal_code: string
  shipping_country: string
  shipping_phone: string
  items: CreateOrderItem[]
  customer_notes?: string
  shipping_cost?: string
  tax?: string
}

// Cart Types (local storage)
export interface CartItem {
  product: ProductList
  variant?: ProductVariant
  quantity: number
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  total: number
}
