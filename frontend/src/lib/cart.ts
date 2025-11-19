'use client'

import { CartItem, ProductList, ProductVariant } from './types'

const CART_STORAGE_KEY = 'aurora_cart'

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return []

  const cartData = localStorage.getItem(CART_STORAGE_KEY)
  if (!cartData) return []

  try {
    return JSON.parse(cartData)
  } catch {
    return []
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
}

export function addToCart(
  product: ProductList,
  quantity: number = 1,
  variant?: ProductVariant
): CartItem[] {
  const cart = getCart()

  // Check if item already exists
  const existingIndex = cart.findIndex(
    (item) =>
      item.product.id === product.id &&
      (variant ? item.variant?.id === variant.id : !item.variant)
  )

  if (existingIndex >= 0) {
    // Update quantity
    cart[existingIndex].quantity += quantity
  } else {
    // Add new item
    cart.push({ product, variant, quantity })
  }

  saveCart(cart)
  return cart
}

export function updateCartItemQuantity(
  productId: number,
  quantity: number,
  variantId?: number
): CartItem[] {
  const cart = getCart()

  const index = cart.findIndex(
    (item) =>
      item.product.id === productId &&
      (variantId ? item.variant?.id === variantId : !item.variant)
  )

  if (index >= 0) {
    if (quantity <= 0) {
      cart.splice(index, 1)
    } else {
      cart[index].quantity = quantity
    }
  }

  saveCart(cart)
  return cart
}

export function removeFromCart(productId: number, variantId?: number): CartItem[] {
  const cart = getCart()

  const filtered = cart.filter(
    (item) =>
      !(
        item.product.id === productId &&
        (variantId ? item.variant?.id === variantId : !item.variant)
      )
  )

  saveCart(filtered)
  return filtered
}

export function clearCart(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CART_STORAGE_KEY)
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    const price = item.variant
      ? parseFloat(item.variant.final_price)
      : parseFloat(item.product.price)
    return total + price * item.quantity
  }, 0)
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0)
}
