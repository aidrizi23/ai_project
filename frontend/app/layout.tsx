import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Navigation } from "@/components/navigation"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Online Store - Shop the Best Products",
  description: "Your one-stop shop for all your needs",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Toaster />
        <footer className="border-t bg-muted/50 mt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4">About Us</h3>
                <p className="text-sm text-muted-foreground">
                  Your trusted online store for quality products at great prices.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Customer Service</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Contact Us</li>
                  <li>Shipping Info</li>
                  <li>Returns</li>
                  <li>FAQ</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Products</li>
                  <li>Categories</li>
                  <li>Deals</li>
                  <li>New Arrivals</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Follow Us</h3>
                <p className="text-sm text-muted-foreground">
                  Stay connected on social media
                </p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
              © 2024 Online Store. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
