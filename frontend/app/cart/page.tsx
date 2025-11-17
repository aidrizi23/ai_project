"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { api } from "@/lib/api"
import { formatPrice } from "@/lib/utils"
import type { Cart } from "@/types"
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react"
import { useAuthStore, useCartStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"

export default function CartPage() {
  const [cart, setCartState] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(true)
  const { isAuthenticated } = useAuthStore()
  const { setCart: setGlobalCart } = useCartStore()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    fetchCart()
  }, [isAuthenticated, router])

  const fetchCart = async () => {
    try {
      const cartData = await api.getCart()
      setCartState(cartData)
      setGlobalCart(cartData)
    } catch (error) {
      console.error("Error fetching cart:", error)
      toast({ title: "Error", description: "Failed to load cart", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  const updateQuantity = async (cartItemId: number, quantity: number) => {
    try {
      const updatedCart = await api.updateCartItem(cartItemId, quantity)
      setCartState(updatedCart)
      setGlobalCart(updatedCart)
      toast({ title: "Success", description: "Cart updated" })
    } catch (error: any) {
      toast({ title: "Error", description: error.response?.data?.message || "Failed to update cart", variant: "destructive" })
    }
  }

  const removeItem = async (cartItemId: number) => {
    try {
      const updatedCart = await api.removeFromCart(cartItemId)
      setCartState(updatedCart)
      setGlobalCart(updatedCart)
      toast({ title: "Success", description: "Item removed from cart" })
    } catch (error: any) {
      toast({ title: "Error", description: error.response?.data?.message || "Failed to remove item", variant: "destructive" })
    }
  }

  const clearCart = async () => {
    if (!confirm("Are you sure you want to clear your cart?")) return

    try {
      await api.clearCart()
      const emptyCart = await api.getCart()
      setCartState(emptyCart)
      setGlobalCart(emptyCart)
      toast({ title: "Success", description: "Cart cleared" })
    } catch (error) {
      toast({ title: "Error", description: "Failed to clear cart", variant: "destructive" })
    }
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag className="h-24 w-24 mx-auto mb-4 text-muted-foreground" />
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Add some products to get started!</p>
        <Link href="/products">
          <Button size="lg">Browse Products</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
        <Button variant="destructive" onClick={clearCart}>
          Clear Cart
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Link href={`/products/${item.productId}`} className="relative w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      {item.productImageUrl && (
                        <Image src={item.productImageUrl} alt={item.productName} fill className="object-cover" />
                      )}
                    </Link>

                    <div className="flex-grow">
                      <Link href={`/products/${item.productId}`}>
                        <h3 className="font-semibold hover:text-primary transition-colors">{item.productName}</h3>
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {formatPrice(item.unitPrice)} each
                      </p>
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center border rounded-md">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="px-4 py-2 font-medium">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stockQuantity}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xl font-bold">{formatPrice(item.totalPrice)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardContent className="p-6 space-y-4">
              <h2 className="text-2xl font-bold">Order Summary</h2>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items ({cart.totalItems})</span>
                  <span>{formatPrice(cart.totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{cart.totalAmount > 50 ? "FREE" : formatPrice(10)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (10%)</span>
                  <span>{formatPrice(cart.totalAmount * 0.1)}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>
                      {formatPrice(
                        cart.totalAmount + (cart.totalAmount > 50 ? 0 : 10) + cart.totalAmount * 0.1
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <Link href="/checkout" className="block">
                <Button size="lg" className="w-full">
                  Proceed to Checkout
                </Button>
              </Link>

              <Link href="/products" className="block">
                <Button variant="outline" size="lg" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
