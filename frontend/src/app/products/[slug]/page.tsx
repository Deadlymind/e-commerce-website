'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { productsApi } from '@/lib/api'
import { ProductDetail } from '@/lib/types'
import { formatPrice } from '@/lib/utils'
import { addToCart } from '@/lib/cart'
import { Minus, Plus, ShoppingCart } from 'lucide-react'

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [product, setProduct] = useState<ProductDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<number | null>(null)

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await productsApi.get(params.slug)
        setProduct(data)
      } catch (error) {
        console.error('Failed to fetch product:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [params.slug])

  const handleAddToCart = () => {
    if (!product) return

    const variant = selectedVariant
      ? product.variants.find(v => v.id === selectedVariant)
      : undefined

    addToCart(product, quantity, variant)
    alert('Added to cart!')
  }

  if (loading) {
    return (
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link href="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    )
  }

  const images = product.images.length > 0 ? product.images : []
  const currentVariant = selectedVariant
    ? product.variants.find(v => v.id === selectedVariant)
    : null

  const price = currentVariant ? currentVariant.final_price : product.price
  const stock = currentVariant ? currentVariant.stock : product.stock
  const isInStock = stock > 0

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border">
            {images.length > 0 ? (
              <Image
                src={images[selectedImage].image}
                alt={product.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-muted" />
            )}
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square overflow-hidden rounded-lg border-2 ${
                    selectedImage === idx ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={img.image}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            {product.category && (
              <Link href={`/products?category=${product.category.slug}`}>
                <Badge variant="secondary">{product.category.name}</Badge>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-4xl font-bold">{formatPrice(price)}</span>
            {product.has_discount && product.compare_at_price && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.compare_at_price)}
                </span>
                <Badge variant="destructive">{product.discount_percentage}% OFF</Badge>
              </>
            )}
          </div>

          {product.short_description && (
            <p className="text-lg text-muted-foreground">{product.short_description}</p>
          )}

          {/* Variants */}
          {product.variants.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Select Option</h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <Button
                    key={variant.id}
                    variant={selectedVariant === variant.id ? "default" : "outline"}
                    onClick={() => setSelectedVariant(variant.id)}
                    disabled={!variant.is_in_stock}
                  >
                    {variant.name}
                    {!variant.is_in_stock && ' (Out of Stock)'}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={!isInStock}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                disabled={!isInStock}
              >
                <Plus className="h-4 w-4" />
              </Button>
              <span className="text-sm text-muted-foreground ml-2">{stock} in stock</span>
            </div>
          </div>

          {/* Add to Cart */}
          <Button
            size="lg"
            className="w-full"
            onClick={handleAddToCart}
            disabled={!isInStock}
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            {isInStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>

          {/* Description */}
          {product.description && (
            <div className="border-t pt-6">
              <h3 className="font-semibold mb-3">Description</h3>
              <div className="prose max-w-none text-muted-foreground">
                {product.description}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {product.related_products.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {product.related_products.map((related) => (
              <Card key={related.id} className="flex flex-col">
                <CardHeader className="p-0">
                  <Link href={`/products/${related.slug}`}>
                    {related.primary_image ? (
                      <div className="relative aspect-square overflow-hidden rounded-t-lg">
                        <Image
                          src={related.primary_image}
                          alt={related.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-square bg-muted rounded-t-lg" />
                    )}
                  </Link>
                </CardHeader>
                <CardContent className="flex-1 p-4">
                  <CardTitle className="text-base line-clamp-2 mb-2">{related.name}</CardTitle>
                  <span className="text-lg font-bold">{formatPrice(related.price)}</span>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Link href={`/products/${related.slug}`} className="w-full">
                    <Button className="w-full" size="sm">View</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
