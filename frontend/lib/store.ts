import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Cart } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  setUser: (user: User | null) => void
  logout: () => void
}

interface CartState {
  cart: Cart | null
  setCart: (cart: Cart | null) => void
  cartItemCount: number
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
    }
  )
)

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  cartItemCount: 0,
  setCart: (cart) =>
    set({
      cart,
      cartItemCount: cart?.totalItems || 0,
    }),
}))
