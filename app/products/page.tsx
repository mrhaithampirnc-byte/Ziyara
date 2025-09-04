"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ShoppingCart, Star, ArrowRight, Grid3X3, List } from "lucide-react"
import { useRouter } from "next/navigation"
import Image from "next/image"

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviews: number
  image: string
  category: string
  inStock: boolean
  description: string
}

const products: Product[] = [
  {
    id: "1",
    name: "باراسيتامول 500 مجم",
    price: 15,
    originalPrice: 20,
    discount: 25,
    rating: 4.5,
    reviews: 128,
    image: "/placeholder.svg?height=200&width=200&text=باراسيتامول",
    category: "مسكنات",
    inStock: true,
    description: "مسكن للألم وخافض للحرارة",
  },
  {
    id: "2",
    name: "فيتامين د 1000 وحدة",
    price: 45,
    originalPrice: 60,
    discount: 25,
    rating: 4.8,
    reviews: 89,
    image: "/placeholder.svg?height=200&width=200&text=فيتامين+د",
    category: "فيتامينات",
    inStock: true,
    description: "مكمل غذائي لتقوية العظام",
  },
  {
    id: "3",
    name: "مضاد حيوي أموكسيسيلين",
    price: 35,
    rating: 4.3,
    reviews: 67,
    image: "/placeholder.svg?height=200&width=200&text=أموكسيسيلين",
    category: "مضادات حيوية",
    inStock: true,
    description: "مضاد حيوي واسع المجال",
  },
  {
    id: "4",
    name: "كريم مرطب للبشرة",
    price: 25,
    originalPrice: 35,
    discount: 29,
    rating: 4.6,
    reviews: 156,
    image: "/placeholder.svg?height=200&width=200&text=كريم+مرطب",
    category: "العناية بالبشرة",
    inStock: false,
    description: "كريم مرطب ومغذي للبشرة الجافة",
  },
  {
    id: "5",
    name: "أوميجا 3 كبسولات",
    price: 85,
    originalPrice: 100,
    discount: 15,
    rating: 4.7,
    reviews: 234,
    image: "/placeholder.svg?height=200&width=200&text=أوميجا+3",
    category: "فيتامينات",
    inStock: true,
    description: "مكمل غذائي لصحة القلب والدماغ",
  },
  {
    id: "6",
    name: "شامبو طبي للشعر",
    price: 55,
    rating: 4.4,
    reviews: 98,
    image: "/placeholder.svg?height=200&width=200&text=شامبو+طبي",
    category: "العناية بالبشرة",
    inStock: true,
    description: "شامبو طبي لعلاج مشاكل فروة الرأس",
  },
  {
    id: "7",
    name: "إيبوبروفين 400 مجم",
    price: 22,
    originalPrice: 28,
    discount: 21,
    rating: 4.2,
    reviews: 145,
    image: "/placeholder.svg?height=200&width=200&text=إيبوبروفين",
    category: "مسكنات",
    inStock: true,
    description: "مسكن قوي ومضاد للالتهابات",
  },
  {
    id: "8",
    name: "فيتامين سي 1000 مجم",
    price: 38,
    rating: 4.6,
    reviews: 187,
    image: "/placeholder.svg?height=200&width=200&text=فيتامين+سي",
    category: "فيتامينات",
    inStock: true,
    description: "مكمل فيتامين سي لتقوية المناعة",
  },
]

const categories = ["الكل", "مسكنات", "فيتامينات", "مضادات حيوية", "العناية بالبشرة"]
const sortOptions = ["الأحدث", "الأكثر مبيعاً", "السعر: من الأقل للأعلى", "السعر: من الأعلى للأقل", "التقييم"]

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("الكل")
  const [sortBy, setSortBy] = useState("الأحدث")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const router = useRouter()

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "الكل" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "السعر: من الأقل للأعلى":
        return a.price - b.price
      case "السعر: من الأعلى للأقل":
        return b.price - a.price
      case "التقييم":
        return b.rating - a.rating
      case "الأكثر مبيعاً":
        return b.reviews - a.reviews
      default:
        return 0
    }
  })

  const handleAddToCart = (productId: string) => {
    console.log("Added to cart:", productId)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card shadow-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <Button variant="ghost" size="sm" onClick={() => router.back()} className="p-2 hover:bg-muted">
              <ArrowRight className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="زيارة" width={32} height={32} className="object-contain" />
              <h1 className="text-xl font-bold text-primary">جميع المنتجات</h1>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="ابحث عن المنتجات والأدوية..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 text-right bg-input border-border focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
      </div>

      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4">
            {/* الفئات */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="whitespace-nowrap flex-shrink-0"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* أدوات التحكم */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{sortedProducts.length} منتج</span>
              </div>

              <div className="flex items-center gap-2">
                {/* ترتيب */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-border rounded-md px-3 py-1 bg-input"
                >
                  {sortOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                {/* عرض الشبكة/القائمة */}
                <div className="flex border border-border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {sortedProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 border-border bg-card group"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={200}
                      height={150}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.discount && (
                      <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground">
                        -{product.discount}%
                      </Badge>
                    )}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-medium">غير متوفر</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <Badge variant="outline" className="text-xs mb-2 border-border">
                      {product.category}
                    </Badge>

                    <h3 className="font-semibold text-sm text-card-foreground mb-2 line-clamp-2 leading-tight">
                      {product.name}
                    </h3>

                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-muted-foreground">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="text-right">
                        <div className="font-bold text-primary text-lg">{product.price} ر.س</div>
                        {product.originalPrice && (
                          <div className="text-xs text-muted-foreground line-through">{product.originalPrice} ر.س</div>
                        )}
                      </div>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(product.id)}
                      disabled={!product.inStock}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <ShoppingCart className="w-3 h-3 ml-1" />
                      {product.inStock ? "أضف للسلة" : "غير متوفر"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden hover:shadow-lg transition-shadow border-border bg-card"
              >
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="relative flex-shrink-0">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={120}
                        height={120}
                        className="w-24 h-24 object-cover rounded-md"
                      />
                      {product.discount && (
                        <Badge className="absolute top-1 right-1 bg-destructive text-destructive-foreground text-xs">
                          -{product.discount}%
                        </Badge>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Badge variant="outline" className="text-xs mb-1 border-border">
                            {product.category}
                          </Badge>
                          <h3 className="font-semibold text-card-foreground mb-1">{product.name}</h3>
                          <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
                        </div>
                        <div className="text-left">
                          <div className="font-bold text-primary text-lg">{product.price} ر.س</div>
                          {product.originalPrice && (
                            <div className="text-sm text-muted-foreground line-through">
                              {product.originalPrice} ر.س
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-muted-foreground">
                            {product.rating} ({product.reviews} تقييم)
                          </span>
                        </div>

                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product.id)}
                          disabled={!product.inStock}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          <ShoppingCart className="w-4 h-4 ml-1" />
                          {product.inStock ? "أضف للسلة" : "غير متوفر"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-2 text-lg">لا توجد منتجات</div>
            <div className="text-sm text-muted-foreground">جرب البحث بكلمات أخرى أو اختر فئة مختلفة</div>
          </div>
        )}
      </div>
    </div>
  )
}
