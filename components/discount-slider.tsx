"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ShoppingBag, Gift } from "lucide-react"
import { useRouter } from "next/navigation"

interface DiscountSlide {
  id: string
  title: string
  subtitle: string
  discount: string
  buttonText: string
  bgGradient: string
  textColor: string
}

const discountSlides: DiscountSlide[] = [
  {
    id: "1",
    title: "خصم 30% على جميع الفيتامينات",
    subtitle: "صالح حتى نهاية الشهر - لا تفوت الفرصة",
    discount: "30%",
    buttonText: "تسوق الآن",
    bgGradient: "from-orange-400 to-red-500",
    textColor: "text-white",
  },
  {
    id: "2",
    title: "خصم 25% على الأدوية العامة",
    subtitle: "عروض خاصة على جميع الأدوية الأساسية",
    discount: "25%",
    buttonText: "تسوق الآن",
    bgGradient: "from-blue-500 to-purple-600",
    textColor: "text-white",
  },
  {
    id: "3",
    title: "خصم 40% على منتجات العناية",
    subtitle: "كريمات ومستحضرات العناية بالبشرة",
    discount: "40%",
    buttonText: "تسوق الآن",
    bgGradient: "from-green-500 to-teal-600",
    textColor: "text-white",
  },
]

export default function DiscountSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const router = useRouter()

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % discountSlides.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % discountSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + discountSlides.length) % discountSlides.length)
  }

  const handleShopNow = () => {
    router.push("/products")
  }

  const currentSlideData = discountSlides[currentSlide]

  return (
    <div className="relative w-full">
      <Card className="overflow-hidden shadow-lg">
        <CardContent className="p-0">
          <div className={`bg-gradient-to-r ${currentSlideData.bgGradient} relative`}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full border-2 border-white/30"></div>
              <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full border-2 border-white/30"></div>
              <div className="absolute top-1/2 left-1/4 w-12 h-12 rounded-full border border-white/20"></div>
            </div>

            <div className="relative p-6 flex items-center justify-between">
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Gift className="w-6 h-6 text-white" />
                  <span className="text-sm font-medium text-white/90">عرض محدود</span>
                </div>

                <h2 className={`text-lg font-bold ${currentSlideData.textColor} mb-1 leading-tight`}>
                  {currentSlideData.title}
                </h2>

                <p className={`text-sm ${currentSlideData.textColor}/80 mb-4 leading-relaxed`}>
                  {currentSlideData.subtitle}
                </p>

                <Button
                  onClick={handleShopNow}
                  className="bg-white text-gray-800 hover:bg-gray-100 font-medium px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <ShoppingBag className="w-4 h-4 ml-2" />
                  {currentSlideData.buttonText}
                </Button>
              </div>

              {/* Discount Badge */}
              <div className="flex-shrink-0 ml-4">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white leading-none">{currentSlideData.discount}</div>
                    <div className="text-xs text-white/80 leading-none mt-1">خصم</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
