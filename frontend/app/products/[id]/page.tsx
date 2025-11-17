"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { api } from "@/lib/api"
import { formatPrice, formatDate } from "@/lib/utils"
import type { Product, Review } from "@/types"
import { Star, ShoppingCart, Minus, Plus } from "lucide-react"
import { useAuthStore, useCartStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: "", comment: "" })
  const { isAuthenticated, user } = useAuthStore()
  const { setCart } = useCartStore()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    Promise.all([
      api.getProduct(parseInt(params.id)),
      api.getProductReviews(parseInt(params.id)),
    ])
      .then(([productData, reviewsData]) => {
        setProduct(productData)
        setReviews(reviewsData)
        setSelectedImage(productData.mainImageUrl || "")
      })
      .catch((error) => {
        console.error("Error:", error)
        toast({ title: "Error", description: "Failed to load product", variant: "destructive" })
      })
      .finally(() => setLoading(false))
  }, [params.id, toast])

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    try {
      const cart = await api.addToCart({ productId: parseInt(params.id), quantity })
      setCart(cart)
      toast({ title: "Success", description: "Product added to cart" })
    } catch (error: any) {
      toast({ title: "Error", description: error.response?.data?.message || "Failed to add to cart", variant: "destructive" })
    }
  }

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    try {
      const newReview = await api.createReview({
        productId: parseInt(params.id),
        rating: reviewForm.rating,
        title: reviewForm.title,
        comment: reviewForm.comment,
      })
      setReviews([newReview, ...reviews])
      setReviewForm({ rating: 5, title: "", comment: "" })
      toast({ title: "Success", description: "Review submitted successfully" })
    } catch (error: any) {
      toast({ title: "Error", description: error.response?.data?.message || "Failed to submit review", variant: "destructive" })
    }
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>
  }

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Product not found</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative h-[500px] bg-muted rounded-lg overflow-hidden">
            {selectedImage && (
              <Image src={selectedImage} alt={product.name} fill className="object-cover" />
            )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.mainImageUrl && (
              <button
                onClick={() => setSelectedImage(product.mainImageUrl!)}
                className={`relative h-24 bg-muted rounded-lg overflow-hidden ${
                  selectedImage === product.mainImageUrl ? "ring-2 ring-primary" : ""
                }`}
              >
                <Image src={product.mainImageUrl} alt={product.name} fill className="object-cover" />
              </button>
            )}
            {product.images.map((image) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(image.imageUrl)}
                className={`relative h-24 bg-muted rounded-lg overflow-hidden ${
                  selectedImage === image.imageUrl ? "ring-2 ring-primary" : ""
                }`}
              >
                <Image src={image.imageUrl} alt={image.altText || product.name} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge className="mb-2">{product.categoryName || "Uncategorized"}</Badge>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.round(product.averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="ml-2 text-sm text-muted-foreground">
                {product.averageRating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="text-4xl font-bold">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xl text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="text-muted-foreground">{product.description || product.shortDescription}</p>

          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4 py-2 font-medium">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                disabled={quantity >= product.stockQuantity}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Badge variant={product.stockQuantity > 0 ? "secondary" : "destructive"}>
              {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : "Out of stock"}
            </Badge>
          </div>

          <Button size="lg" className="w-full" onClick={handleAddToCart} disabled={product.stockQuantity === 0}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Customer Reviews</h2>

        {isAuthenticated && (
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Write a Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <Label>Rating</Label>
                  <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setReviewForm({ ...reviewForm, rating })}
                      >
                        <Star
                          className={`h-6 w-6 ${
                            rating <= reviewForm.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label htmlFor="title">Title</Label>
                  <input
                    id="title"
                    className="w-full mt-2 px-3 py-2 border rounded-md"
                    value={reviewForm.title}
                    onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="comment">Review</Label>
                  <Textarea
                    id="comment"
                    className="mt-2"
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit">Submit Review</Button>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-6">
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{review.userName}</span>
                    {review.isVerifiedPurchase && (
                      <Badge variant="secondary" className="text-xs">Verified Purchase</Badge>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">{formatDate(review.createdAt)}</span>
                </div>
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <h4 className="font-semibold mb-2">{review.title}</h4>
                <p className="text-muted-foreground">{review.comment}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
