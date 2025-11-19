'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { getCart, updateCartItemQuantity, removeFromCart, getCartTotal } from '@/lib/cart'
import { CartItem } from '@/lib/types'
import { formatPrice } from '@/lib/utils'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setCart(getCart())
  }, [])

  const handleUpdateQuantity = (productId: number, quantity: number, variantId?: number) => {
    const updatedCart = updateCartItemQuantity(productId, quantity, variantId)
    setCart(updatedCart)
  }

  const handleRemove = (productId: number, variantId?: number) => {
    const updatedCart = removeFromCart(productId, variantId)
    setCart(updatedCart)
  }

  if (!mounted) {
    return <div className="container py-8">Loading...</div>
  }

  const subtotal = getCartTotal(cart)

  if (cart.length === 0) {
    return (
      <div className="container py-16">
        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" />
            </div>
            <CardTitle>Your cart is empty</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">
              Start adding products to your cart
            </p>
          </CardContent>
          <CardFooter className="justify-center">
            <Link href="/products">
              <Button>Browse Products</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const price = item.variant
              ? parseFloat(item.variant.final_price)
              : parseFloat(item.product.price)
            const lineTotal = price * item.quantity

            return (
              <Card key={`${item.product.id}-${item.variant?.id || 'no-variant'}`}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <Link href={`/products/${item.product.slug}`} className="flex-shrink-0">
                      {item.product.primary_image ? (
                        <div className="relative w-24 h-24 overflow-hidden rounded-lg">
                          <Image
                            src={item.product.primary_image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-24 h-24 bg-muted rounded-lg" />
                      )}
                    </Link>

                    <div className="flex-1">
                      <Link href={`/products/${item.product.slug}`}>
                        <h3 className="font-semibold hover:underline">{item.product.name}</h3>
                      </Link>
                      {item.variant && (
                        <p className="text-sm text-muted-foreground">{item.variant.name}</p>
                      )}
                      <p className="text-lg font-bold mt-2">{formatPrice(price)}</p>

                      <div className="flex items-center gap-2 mt-4">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            handleUpdateQuantity(
                              item.product.id,
                              item.quantity - 1,
                              item.variant?.id
                            )
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() =>
                            handleUpdateQuantity(
                              item.product.id,
                              item.quantity + 1,
                              item.variant?.id
                            )
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <p className="text-lg font-bold">{formatPrice(lineTotal)}</p>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemove(item.product.id, item.variant?.id)}
                      >
                        <Trash2 className="h-5 w-5 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">Calculated at checkout</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold">{formatPrice(subtotal)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link href="/checkout" className="w-full">
                <Button className="w-full" size="lg">
                  Proceed to Checkout
                </Button>
              </Link>
            </CardFooter>
          </Card>

          <Link href="/products">
            <Button variant="ghost" className="w-full mt-4">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
