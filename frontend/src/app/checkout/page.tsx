'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getCart, getCartTotal, clearCart } from '@/lib/cart'
import { ordersApi } from '@/lib/api'
import { formatPrice } from '@/lib/utils'
import { CartItem } from '@/lib/types'

export default function CheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    shipping_full_name: '',
    shipping_street_address: '',
    shipping_apartment: '',
    shipping_city: '',
    shipping_state: '',
    shipping_postal_code: '',
    shipping_country: 'United States',
    shipping_phone: '',
  })

  useEffect(() => {
    const cartData = getCart()
    if (cartData.length === 0) {
      router.push('/cart')
    }
    setCart(cartData)
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const items = cart.map((item) => ({
        product_id: item.product.id,
        variant_id: item.variant?.id,
        quantity: item.quantity,
      }))

      const order = await ordersApi.create({
        ...formData,
        items,
        shipping_cost: '0.00',
        tax: '0.00',
      })

      clearCart()
      alert('Order placed successfully!')
      router.push(`/account/orders/${order.id}`)
    } catch (error: any) {
      console.error('Checkout failed:', error)
      alert(error.data?.detail || 'Checkout failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const subtotal = getCartTotal(cart)

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="shipping_full_name">Full Name</Label>
                  <Input
                    id="shipping_full_name"
                    name="shipping_full_name"
                    required
                    value={formData.shipping_full_name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label htmlFor="shipping_street_address">Street Address</Label>
                  <Input
                    id="shipping_street_address"
                    name="shipping_street_address"
                    required
                    value={formData.shipping_street_address}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label htmlFor="shipping_apartment">Apartment, Suite, etc. (optional)</Label>
                  <Input
                    id="shipping_apartment"
                    name="shipping_apartment"
                    value={formData.shipping_apartment}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="shipping_city">City</Label>
                    <Input
                      id="shipping_city"
                      name="shipping_city"
                      required
                      value={formData.shipping_city}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <Label htmlFor="shipping_state">State</Label>
                    <Input
                      id="shipping_state"
                      name="shipping_state"
                      required
                      value={formData.shipping_state}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="shipping_postal_code">Postal Code</Label>
                    <Input
                      id="shipping_postal_code"
                      name="shipping_postal_code"
                      required
                      value={formData.shipping_postal_code}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <Label htmlFor="shipping_phone">Phone</Label>
                    <Input
                      id="shipping_phone"
                      name="shipping_phone"
                      type="tel"
                      required
                      value={formData.shipping_phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {cart.map((item) => {
                    const price = item.variant
                      ? parseFloat(item.variant.final_price)
                      : parseFloat(item.product.price)

                    return (
                      <div key={`${item.product.id}-${item.variant?.id || 'no-variant'}`} className="flex justify-between text-sm">
                        <span>
                          {item.product.name} {item.variant && `(${item.variant.name})`} x {item.quantity}
                        </span>
                        <span className="font-medium">{formatPrice(price * item.quantity)}</span>
                      </div>
                    )
                  })}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold">Free</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold">{formatPrice(subtotal)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" className="w-full mt-4" size="lg" disabled={loading}>
              {loading ? 'Processing...' : 'Place Order'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
