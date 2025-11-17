"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { api } from "@/lib/api"
import { formatPrice } from "@/lib/utils"
import type { Product, Category } from "@/types"
import { Search, Star, SlidersHorizontal } from "lucide-react"
import { useAuthStore, useCartStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(1)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [searchInput, setSearchInput] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>()
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const { isAuthenticated } = useAuthStore()
  const { setCart } = useCartStore()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()

  useEffect(() => {
    const categoryId = searchParams.get("categoryId")
    if (categoryId) {
      setSelectedCategory(parseInt(categoryId))
    }
  }, [searchParams])

  useEffect(() => {
    fetchProducts()
  }, [page, search, selectedCategory, minPrice, maxPrice, sortBy])

  useEffect(() => {
    api.getCategories().then(setCategories).catch(console.error)
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const response = await api.getProducts({
        page,
        pageSize: 12,
        search: search || undefined,
        categoryId: selectedCategory,
        minPrice: minPrice ? parseFloat(minPrice) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
        sortBy,
      })
      setProducts(response.products)
      setTotalPages(response.totalPages)
    } catch (error) {
      console.error("Error fetching products:", error)
      toast({
        title: "Error",
        description: "Failed to load products",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearch(searchInput)
    setPage(1)
  }

  const handleAddToCart = async (productId: number) => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    try {
      const cart = await api.addToCart({ productId, quantity: 1 })
      setCart(cart)
      toast({
        title: "Success",
        description: "Product added to cart",
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Failed to add to cart",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">All Products</h1>
        <p className="text-muted-foreground">
          Discover our wide range of quality products
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold flex items-center mb-4">
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  Filters
                </h3>
              </div>

              {/* Search */}
              <div className="space-y-2">
                <Label>Search</Label>
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    placeholder="Search products..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                  />
                  <Button type="submit" size="icon">
                    <Search className="h-4 w-4" />
                  </Button>
                </form>
              </div>

              {/* Categories */}
              <div className="space-y-2">
                <Label>Category</Label>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory(undefined)
                      setPage(1)
                    }}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      !selectedCategory
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setSelectedCategory(category.id)
                        setPage(1)
                      }}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                        selectedCategory === category.id
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted"
                      }`}
                    >
                      {category.name} ({category.productCount})
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <Label>Price Range</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>

              {/* Sort By */}
              <div className="space-y-2">
                <Label>Sort By</Label>
                <select
                  className="w-full px-3 py-2 rounded-md border"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Name</option>
                  <option value="price">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="created">Newest First</option>
                </select>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setSearch("")
                  setSearchInput("")
                  setSelectedCategory(undefined)
                  setMinPrice("")
                  setMaxPrice("")
                  setSortBy("name")
                  setPage(1)
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-muted animate-pulse h-96 rounded-lg" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No products found</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                      <Link href={`/products/${product.id}`}>
                        <div className="relative h-64 bg-muted">
                          {product.mainImageUrl && (
                            <Image
                              src={product.mainImageUrl}
                              alt={product.name}
                              fill
                              className="object-cover hover:scale-105 transition-transform duration-300"
                            />
                          )}
                          {product.compareAtPrice && (
                            <Badge className="absolute top-2 right-2" variant="destructive">
                              Sale
                            </Badge>
                          )}
                        </div>
                      </Link>
                      <CardContent className="p-4 flex-grow">
                        <Link href={`/products/${product.id}`}>
                          <h3 className="font-semibold mb-2 hover:text-primary transition-colors line-clamp-1">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {product.shortDescription}
                        </p>
                        <div className="flex items-center mb-3">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="ml-1 text-sm font-medium">
                            {product.averageRating.toFixed(1)}
                          </span>
                          <span className="ml-1 text-sm text-muted-foreground">
                            ({product.reviewCount})
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xl font-bold">
                              {formatPrice(product.price)}
                            </span>
                            {product.compareAtPrice && (
                              <span className="ml-2 text-sm text-muted-foreground line-through">
                                {formatPrice(product.compareAtPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <Button
                          className="w-full"
                          onClick={() => handleAddToCart(product.id)}
                          disabled={product.stockQuantity === 0}
                        >
                          {product.stockQuantity === 0 ? "Out of Stock" : "Add to Cart"}
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-2 mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {page} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
