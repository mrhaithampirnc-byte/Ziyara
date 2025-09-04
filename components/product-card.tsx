"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import { useState } from "react"

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
  category: string
  inStock: boolean
  discount?: number
  isBestseller?: boolean
  isNew?: boolean
  description?: string
  type?: string
}

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleAddToCart = async () => {
    if (!product.inStock || !onAddToCart) return

    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      onAddToCart(product)
    } finally {
      setIsLoading(false)
    }
  }

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : product.discount || 0

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md overflow-hidden">
      <div className="relative">
        <div className="aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {product.isBestseller && (
            <Badge className="bg-orange-500 hover:bg-orange-600 text-white text-xs">الأكثر مبيعاً</Badge>
          )}
          {product.isNew && <Badge className="bg-green-500 hover:bg-green-600 text-white text-xs">جديد</Badge>}
          {discountPercentage > 0 && (
            <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 min-w-fit">
              -{discountPercentage}%
            </Badge>
          )}
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="destructive" className="text-sm">
              غير متوفر
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <Badge variant="outline" className="text-xs mb-2">
          {product.category}
        </Badge>

        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm leading-tight">{product.name}</h3>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-emerald-600">{product.price} ر.س</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">{product.originalPrice} ر.س</span>
          )}
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock || isLoading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-sm py-2"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              جاري الإضافة...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              {product.inStock ? "أضف للسلة" : "غير متوفر"}
            </div>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
