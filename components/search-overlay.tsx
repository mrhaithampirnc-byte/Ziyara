"use client"

import { useState, useEffect } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X, History, TrendingUp } from "lucide-react"
import ProductCard from "./product-card"

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

const mockProducts = [
  {
    id: "1",
    name: "باراسيتامول 500 مجم",
    price: 15,
    originalPrice: 20,
    rating: 4.5,
    reviews: 120,
    image: "/paracetamol-medicine.png",
    category: "مسكنات",
    inStock: true,
    discount: 25,
    isBestseller: true,
    description: "مسكن للألم وخافض للحرارة",
  },
  {
    id: "2",
    name: "فيتامين د 1000 وحدة",
    price: 45,
    rating: 4.8,
    reviews: 89,
    image: "/vitamin-d-supplement.png",
    category: "فيتامينات",
    inStock: true,
    isNew: true,
    description: "مكمل غذائي لتقوية العظام",
  },
  {
    id: "3",
    name: "مضاد حيوي أموكسيسيلين",
    price: 35,
    originalPrice: 40,
    rating: 4.2,
    reviews: 67,
    image: "/antibiotic-medicine.png",
    category: "مضادات حيوية",
    inStock: true,
    discount: 12,
    description: "مضاد حيوي واسع المجال",
  },
  {
    id: "4",
    name: "كريم جلدية للحساسية",
    price: 28,
    rating: 4.6,
    reviews: 45,
    image: "/skin-cream-medicine.png",
    category: "منتجات جلدية",
    inStock: false,
    description: "كريم لعلاج الحساسية والالتهابات",
  },
]

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState(mockProducts)
  const [isSearching, setIsSearching] = useState(false)

  const recentSearches = ["باراسيتامول", "فيتامين د", "مضاد حيوي", "كريم جلدية"]
  const trendingSearches = ["أدوية السكري", "مكملات غذائية", "أدوية الحساسية", "منتجات العناية بالبشرة"]

  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true)
      const timer = setTimeout(() => {
        const filtered = mockProducts.filter(
          (product) =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description?.toLowerCase().includes(searchQuery.toLowerCase()),
        )
        setSearchResults(filtered)
        setIsSearching(false)
      }, 300)

      return () => clearTimeout(timer)
    } else {
      setSearchResults(mockProducts)
      setIsSearching(false)
    }
  }, [searchQuery])

  const handleSearch = (query: string = searchQuery) => {
    if (query.trim()) {
      setSearchQuery(query)
      console.log("Searching for:", query)
    }
  }

  const handleAddToCart = (product: any) => {
    console.log("Added to cart:", product)
    // Here you would typically call your cart management function
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="top" className="flex flex-col h-full">
        <SheetHeader className="flex flex-row items-center justify-between pr-6">
          <SheetTitle className="text-xl font-bold text-gray-900">البحث</SheetTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </SheetHeader>

        <div className="p-4 border-b flex items-center gap-2">
          <Input
            placeholder="ابحث عن الأدوية والمنتجات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                handleSearch()
              }
            }}
            className="flex-1"
          />
          <Button onClick={() => handleSearch()} size="icon" className="bg-emerald-600 hover:bg-emerald-700">
            <Search className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {searchQuery.trim() ? (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                {isSearching ? "جاري البحث..." : `نتائج البحث (${searchResults.length})`}
              </h3>
              {isSearching ? (
                <div className="flex justify-center py-8">
                  <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : searchResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {searchResults.map((product) => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Search className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>لم يتم العثور على نتائج لـ "{searchQuery}"</p>
                  <p className="text-sm mt-2">جرب البحث بكلمات مختلفة</p>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Recent Searches */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <History className="w-5 h-5 text-gray-600" />
                  عمليات البحث الأخيرة
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="rounded-full bg-transparent"
                      onClick={() => handleSearch(term)}
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Trending Searches */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-gray-600" />
                  عمليات البحث الشائعة
                </h3>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((term, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="rounded-full bg-transparent"
                      onClick={() => handleSearch(term)}
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
