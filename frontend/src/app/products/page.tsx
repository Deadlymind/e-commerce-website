import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { productsApi, categoriesApi } from '@/lib/api'
import { formatPrice } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined }
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1
  const category = searchParams.category
  const search = searchParams.search
  const ordering = searchParams.ordering || '-created_at'

  let products = []
  let categories = []

  try {
    const [productsResponse, categoriesResponse] = await Promise.all([
      productsApi.list({ page, category, search, ordering }),
      categoriesApi.list(),
    ])
    products = productsResponse.results
    categories = categoriesResponse
  } catch (error) {
    console.error('Failed to fetch products:', error)
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Products</h1>
        <p className="text-muted-foreground">Browse our complete collection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Categories</h3>
            <div className="space-y-2">
              <Link href="/products">
                <Button variant={!category ? "default" : "ghost"} className="w-full justify-start">
                  All Products
                </Button>
              </Link>
              {categories.filter(cat => !cat.parent).map((cat) => (
                <Link key={cat.id} href={`/products?category=${cat.slug}`}>
                  <Button
                    variant={category === cat.slug ? "default" : "ghost"}
                    className="w-full justify-start"
                  >
                    {cat.name}
                  </Button>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Sort By</h3>
            <div className="space-y-2">
              <Link href={`/products?ordering=-created_at${category ? `&category=${category}` : ''}`}>
                <Button variant={ordering === '-created_at' ? "default" : "ghost"} className="w-full justify-start text-sm">
                  Newest
                </Button>
              </Link>
              <Link href={`/products?ordering=price${category ? `&category=${category}` : ''}`}>
                <Button variant={ordering === 'price' ? "default" : "ghost"} className="w-full justify-start text-sm">
                  Price: Low to High
                </Button>
              </Link>
              <Link href={`/products?ordering=-price${category ? `&category=${category}` : ''}`}>
                <Button variant={ordering === '-price' ? "default" : "ghost"} className="w-full justify-start text-sm">
                  Price: High to Low
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="md:col-span-3">
          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="flex flex-col">
                  <CardHeader className="p-0">
                    <Link href={`/products/${product.slug}`}>
                      {product.primary_image ? (
                        <div className="relative aspect-square overflow-hidden rounded-t-lg">
                          <Image
                            src={product.primary_image}
                            alt={product.name}
                            fill
                            className="object-cover hover:scale-105 transition-transform"
                          />
                        </div>
                      ) : (
                        <div className="aspect-square bg-muted rounded-t-lg" />
                      )}
                    </Link>
                  </CardHeader>
                  <CardContent className="flex-1 p-4">
                    <Link href={`/products/${product.slug}`}>
                      <CardTitle className="text-lg line-clamp-2 mb-2 hover:underline">
                        {product.name}
                      </CardTitle>
                    </Link>
                    {product.short_description && (
                      <CardDescription className="line-clamp-2">
                        {product.short_description}
                      </CardDescription>
                    )}
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
                      {product.has_discount && product.compare_at_price && (
                        <>
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(product.compare_at_price)}
                          </span>
                          <Badge variant="destructive">{product.discount_percentage}% OFF</Badge>
                        </>
                      )}
                    </div>
                    {!product.is_in_stock && (
                      <Badge variant="secondary" className="mt-2">Out of Stock</Badge>
                    )}
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Link href={`/products/${product.slug}`} className="w-full">
                      <Button className="w-full" disabled={!product.is_in_stock}>
                        {product.is_in_stock ? 'View Details' : 'Out of Stock'}
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
