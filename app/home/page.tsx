"use client"

import { useEffect, useState } from "react"
import { TopHeader } from "@/components/top-header"
import { BottomNavbar } from "@/components/bottom-navbar"
import { SearchOverlay } from "@/components/search-overlay"
import { NurseRequestOverlay } from "@/components/nurse-request-overlay"
import { LabTestOverlay } from "@/components/lab-test-overlay"
import { CartOverlay } from "@/components/cart-overlay"
// Removed AppointmentBookingOverlay
import CategoryCards from "@/components/category-cards"
import ProductCard from "@/components/product-card"
import FloatingMedicalIcons from "@/components/floating-medical-icons"
import DiscountSlider from "@/components/discount-slider"
// ChatWidget import removed
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Filter,
  SlidersHorizontal,
  Star,
  Clock,
  AlertCircle,
  Shield,
  Truck,
  HeadphonesIcon,
  Zap,
  CheckCircle,
  ArrowRight,
  Sparkles,
  ThumbsUp,
  Users,
  Package,
  ShoppingCart,
  Stethoscope,
  FlaskRound,
} from "lucide-react"

// Sample products data - expanded to include all categories
const sampleProducts = {
  local: [
    {
      id: "1",
      name: "باراسيتامول 500 مجم - 20 قرص",
      price: 15,
      originalPrice: 20,
      rating: 4.5,
      reviews: 128,
      image: "/placeholder.svg?height=200&width=200&text=باراسيتامول",
      category: "مسكنات الألم",
      inStock: true,
      discount: 25,
      isBestseller: true,
    },
    {
      id: "2",
      name: "أموكسيسيلين 250 مجم - كبسولات",
      price: 35,
      rating: 4.2,
      reviews: 89,
      image: "/placeholder.svg?height=200&width=200&text=أموكسيسيلين",
      category: "مضادات حيوية",
      inStock: true,
      isNew: true,
    },
    {
      id: "3",
      name: "فيتامين د3 1000 وحدة دولية",
      price: 45,
      originalPrice: 55,
      rating: 4.7,
      reviews: 203,
      image: "/placeholder.svg?height=200&width=200&text=فيتامين+د3",
      category: "فيتامينات ومكملات",
      inStock: false,
      discount: 18,
    },
    {
      id: "4",
      name: "شراب الكحة للأطفال - 120 مل",
      price: 25,
      rating: 4.3,
      reviews: 156,
      image: "/placeholder.svg?height=200&width=200&text=شراب+الكحة",
      category: "أدوية الأطفال",
      inStock: true,
    },
  ],
  imported: [
    {
      id: "5",
      name: "Augmentin 625mg - 14 Tablets",
      price: 85,
      originalPrice: 95,
      rating: 4.8,
      reviews: 342,
      image: "/placeholder.svg?height=200&width=200&text=Augmentin",
      category: "مضادات حيوية مستوردة",
      inStock: true,
      discount: 11,
      isBestseller: true,
    },
    {
      id: "6",
      name: "Omega-3 Fish Oil 1000mg",
      price: 120,
      rating: 4.6,
      reviews: 278,
      image: "/placeholder.svg?height=200&width=200&text=Omega-3",
      category: "مكملات غذائية",
      inStock: true,
      isNew: true,
    },
    {
      id: "7",
      name: "Aspirin 100mg - 30 Tablets",
      price: 45,
      rating: 4.4,
      reviews: 156,
      image: "/placeholder.svg?height=200&width=200&text=Aspirin",
      category: "أدوية القلب",
      inStock: true,
    },
  ],
  rare: [
    {
      id: "8",
      name: "دواء نادر للأمراض المناعية",
      price: 450,
      rating: 4.9,
      reviews: 23,
      image: "/placeholder.svg?height=200&width=200&text=دواء+نادر",
      category: "أدوية متخصصة",
      inStock: true,
      isNew: true,
    },
    {
      id: "9",
      name: "علاج الأمراض النادرة - حقن",
      price: 680,
      rating: 4.8,
      reviews: 12,
      image: "/placeholder.svg?height=200&width=200&text=علاج+نادر",
      category: "أدوية نادرة",
      inStock: false,
    },
  ],
  supplements: [
    {
      id: "10",
      name: "فيتامين سي 1000 مجم",
      price: 35,
      originalPrice: 45,
      rating: 4.6,
      reviews: 234,
      image: "/placeholder.svg?height=200&width=200&text=فيتامين+سي",
      category: "فيتامينات",
      inStock: true,
      discount: 22,
      isBestseller: true,
    },
    {
      id: "11",
      name: "كالسيوم + مغنيسيوم + زنك",
      price: 55,
      rating: 4.5,
      reviews: 189,
      image: "/placeholder.svg?height=200&width=200&text=كالسيوم",
      category: "معادن",
      inStock: true,
    },
    {
      id: "12",
      name: "أوميجا 3 + فيتامين د",
      price: 85,
      rating: 4.7,
      reviews: 167,
      image: "/placeholder.svg?height=200&width=200&text=أوميجا+3",
      category: "مكملات متقدمة",
      inStock: true,
      isNew: true,
    },
    {
      id: "13",
      name: "بروتين مصل اللبن",
      price: 120,
      rating: 4.4,
      reviews: 98,
      image: "/placeholder.svg?height=200&width=200&text=بروتين",
      category: "بروتينات",
      inStock: true,
    },
  ],
  skincare: [
    {
      id: "14",
      name: "كريم مرطب للوجه - 50 مل",
      price: 65,
      originalPrice: 80,
      rating: 4.5,
      reviews: 145,
      image: "/placeholder.svg?height=200&width=200&text=كريم+مرطب",
      category: "ترطيب",
      inStock: true,
      discount: 19,
    },
    {
      id: "15",
      name: "سيروم فيتامين سي",
      price: 95,
      rating: 4.7,
      reviews: 203,
      image: "/placeholder.svg?height=200&width=200&text=سيروم",
      category: "مكافحة الشيخوخة",
      inStock: true,
      isBestseller: true,
    },
    {
      id: "16",
      name: "واقي الشمس SPF 50",
      price: 45,
      rating: 4.6,
      reviews: 178,
      image: "/placeholder.svg?height=200&width=200&text=واقي+الشمس",
      category: "حماية من الشمس",
      inStock: true,
    },
    {
      id: "17",
      name: "غسول الوجه المنظف",
      price: 35,
      rating: 4.3,
      reviews: 134,
      image: "/placeholder.svg?height=200&width=200&text=غسول",
      category: "تنظيف",
      inStock: true,
      isNew: true,
    },
  ],
  baby: [
    {
      id: "18",
      name: "حليب أطفال - المرحلة الأولى",
      price: 85,
      rating: 4.8,
      reviews: 267,
      image: "/placeholder.svg?height=200&width=200&text=حليب+أطفال",
      category: "تغذية الرضع",
      inStock: true,
      isBestseller: true,
    },
    {
      id: "19",
      name: "حفاضات أطفال - حجم متوسط",
      price: 45,
      originalPrice: 55,
      rating: 4.6,
      reviews: 189,
      image: "/placeholder.svg?height=200&width=200&text=حفاضات",
      category: "حفاضات",
      inStock: true,
      discount: 18,
    },
    {
      id: "20",
      name: "شامبو أطفال لطيف",
      price: 25,
      rating: 4.7,
      reviews: 156,
      image: "/placeholder.svg?height=200&width=200&text=شامبو+أطفال",
      category: "عناية شخصية",
      inStock: true,
    },
    {
      id: "21",
      name: "فيتامينات للأطفال - نكهة الفراولة",
      price: 35,
      rating: 4.5,
      reviews: 123,
      image: "/placeholder.svg?height=200&width=200&text=فيتامينات+أطفال",
      category: "فيتامينات أطفال",
      inStock: true,
      isNew: true,
    },
  ],
  medical: [
    {
      id: "22",
      name: "جهاز قياس ضغط الدم الرقمي",
      price: 350,
      originalPrice: 420,
      rating: 4.7,
      reviews: 89,
      image: "/placeholder.svg?height=200&width=200&text=جهاز+ضغط",
      category: "أجهزة قياس",
      inStock: true,
      discount: 17,
      isBestseller: true,
    },
    {
      id: "23",
      name: "جهاز قياس السكر + شرائح",
      price: 180,
      rating: 4.6,
      reviews: 134,
      image: "/placeholder.svg?height=200&width=200&text=جهاز+سكر",
      category: "أجهزة السكري",
      inStock: true,
    },
    {
      id: "24",
      name: "ترمومتر رقمي",
      price: 45,
      rating: 4.5,
      reviews: 167,
      image: "/placeholder.svg?height=200&width=200&text=ترمومتر",
      category: "أجهزة قياس الحرارة",
      inStock: true,
    },
    {
      id: "25",
      name: "جهاز استنشاق البخار",
      price: 120,
      rating: 4.4,
      reviews: 78,
      image: "/placeholder.svg?height=200&width=200&text=جهاز+استنشاق",
      category: "أجهزة التنفس",
      inStock: true,
      isNew: true,
    },
  ],
  energy: [
    {
      id: "26",
      name: "مشروب الطاقة الطبيعي",
      price: 25,
      rating: 4.3,
      reviews: 145,
      image: "/placeholder.svg?height=200&width=200&text=مشروب+طاقة",
      category: "مشروبات طاقة",
      inStock: true,
    },
    {
      id: "27",
      name: "كبسولات الجينسنغ",
      price: 65,
      originalPrice: 80,
      rating: 4.5,
      reviews: 98,
      image: "/placeholder.svg?height=200&width=200&text=جينسنغ",
      category: "أعشاب طبيعية",
      inStock: true,
      discount: 19,
    },
    {
      id: "28",
      name: "فيتامين ب المركب",
      price: 45,
      rating: 4.6,
      reviews: 123,
      image: "/placeholder.svg?height=200&width=200&text=فيتامين+ب",
      category: "فيتامينات الطاقة",
      inStock: true,
      isBestseller: true,
    },
    {
      id: "29",
      name: "مكمل الكافيين الطبيعي",
      price: 55,
      rating: 4.2,
      reviews: 87,
      image: "/placeholder.svg?height=200&width=200&text=كافيين",
      category: "منشطات طبيعية",
      inStock: true,
      isNew: true,
    },
  ],
}

// Category titles mapping
const categoryTitles = {
  local: "الأدوية المحلية",
  imported: "الأدوية المستوردة",
  rare: "الأدوية النادرة",
  supplements: "المكملات الغذائية",
  skincare: "العناية بالبشرة",
  baby: "منتجات الأطفال",
  medical: "الأجهزة الطبية",
  energy: "مقويات الطاقة",
}

// Featured products (mix from different categories)
const featuredProducts = [
  sampleProducts.local[0], // باراسيتامول
  sampleProducts.imported[0], // Augmentin
  sampleProducts.supplements[0], // فيتامين سي
  sampleProducts.skincare[1], // سيروم فيتامين سي
  sampleProducts.medical[0], // جهاز ضغط
  sampleProducts.baby[0], // حليب أطفال
]

// Customer testimonials
const testimonials = [
  {
    id: 1,
    name: "أحمد محمد",
    rating: 5,
    comment: "خدمة ممتازة وتوصيل سريع. الأدوية أصلية ومضمونة.",
    avatar: "/placeholder.svg?height=40&width=40&text=أ",
  },
  {
    id: 2,
    name: "فاطمة علي",
    rating: 5,
    comment: "أفضل صيدلية إلكترونية جربتها. أسعار منافسة وجودة عالية.",
    avatar: "/placeholder.svg?height=40&width=40&text=ف",
  },
  {
    id: 3,
    name: "محمد حسن",
    rating: 5,
    comment: "الممرض المنزلي كان محترف جداً. خدمة تستحق التقدير.",
    avatar: "/placeholder.svg?height=40&width=40&text=م",
  },
]

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("home")
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearchOverlay, setShowSearchOverlay] = useState(false)
  const [showNurseRequestOverlay, setShowNurseRequestOverlay] = useState(false)
  const [showLabTestOverlay, setShowLabTestOverlay] = useState(false)
  const [showCartOverlay, setShowCartOverlay] = useState(false)
  // Removed showAppointmentBookingOverlay state

  // Session expiry popup
  const [sessionExpired, setSessionExpired] = useState(false)

  useEffect(() => {
    const getCookie = (name: string) => {
      const match = document.cookie.match(
        new RegExp("(?:^|; )" + name.replace(/([.$?*|{}()[\]\\/+^])/g, "\\$1") + "=([^;]*)"),
      )
      return match ? decodeURIComponent(match[1]) : undefined
    }

    const checkExpiry = () => {
      const expRaw = getCookie("ziyara_auth_exp")
      const now = Math.floor(Date.now() / 1000)
      const exp = expRaw ? Number.parseInt(expRaw, 10) : undefined
      if (exp && Number.isFinite(exp) && exp <= now) {
        setSessionExpired(true)
        return true
      }
      return false
    }

    // Initial check
    if (checkExpiry()) return

    // Schedule check at exact expiry if available
    const expRaw = getCookie("ziyara_auth_exp")
    let timer: any
    if (expRaw) {
      const exp = Number.parseInt(expRaw, 10)
      const msUntil = Math.max(0, exp * 1000 - Date.now())
      timer = setTimeout(() => setSessionExpired(true), msUntil)
    } else {
      // Fallback polling every 60s if no exp cookie
      timer = setInterval(checkExpiry, 60000)
    }
    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [])

  // Cart state
  const [cartItems, setCartItems] = useState<any[]>([])

  const handleSectionChange = (section: string) => {
    if (section === "search") {
      setShowSearchOverlay(true)
    } else if (section === "nurse") {
      setShowNurseRequestOverlay(true)
    } else if (section === "lab") {
      window.location.href = "/lab-test"
      return
    } else if (section === "cart") {
      setShowCartOverlay(true)
    } else if (section === "appointment") {
      window.location.href = "/online-consultation"
      return
    } else if (section === "profile") {
      window.location.href = "/profile"
    } else {
      setActiveSection(section)
    }
  }

  const handleStartShopping = () => {
    window.location.href = "/products"
  }

  // Cart functions
  const addToCart = (product: any) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id)
      if (existingItem) {
        return prevItems.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      } else {
        return [...prevItems, { ...product, quantity: 1 }]
      }
    })
  }

  const updateCartQuantity = (id: string, quantity: number) => {
    setCartItems((prevItems) => prevItems.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const removeFromCart = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setCartItems([])
  }

  const renderContent = () => {
    switch (activeSection) {
      case "home":
        return (
          <div className="space-y-8 sm:space-y-12">
            {/* Enhanced Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 p-8 sm:p-12 lg:p-16 text-white">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fillRule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fillOpacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
              </div>

              <div className="relative z-10 max-w-4xl">
                <div className="flex items-center gap-4 mb-6">
                  <Image src="/logo.png" alt="زيارة" width={64} height={48} className="object-contain" />
                  <div className="text-3xl sm:text-4xl font-bold text-white">زيارة</div>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <Badge className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm font-medium">
                    <Sparkles className="w-4 h-4 mr-2" />
                    الأفضل في مصر
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                  صحتك أولويتنا
                  <br />
                  <span className="text-yellow-300">في زيارة</span>
                </h1>

                <p className="text-lg sm:text-xl opacity-90 max-w-2xl mb-8 leading-relaxed">
                  احصل على أفضل الأدوية والمنتجات الصحية مع خدمات طبية متكاملة وتوصيل فوري لمنزلك
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button
                    size="lg"
                    onClick={handleStartShopping}
                    className="bg-white text-emerald-600 hover:bg-gray-100 text-lg px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Shield className="w-6 h-6 text-emerald-600 mr-2" />
                    ابدأ التسوق الآن
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap items-center gap-6 text-sm opacity-90">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    <span>مرخص من وزارة الصحة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>ضمان الجودة 100%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    <span>توصيل مجاني للطلبات +200 جنيه</span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
              <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-yellow-300/20 rounded-full animate-bounce delay-500"></div>
            </div>

            {/* Enhanced Quick Search */}
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <button
                  onClick={() => setShowSearchOverlay(true)}
                  className="w-full p-6 text-right rounded-2xl border-2 border-gray-200 hover:border-emerald-400 transition-all duration-300 bg-white shadow-lg hover:shadow-xl group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-100 rounded-xl group-hover:bg-emerald-200 transition-colors">
                      <ShoppingCart className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div className="flex-1 text-right">
                      <div className="text-gray-900 font-semibold text-lg mb-1">ابحث عن احتياجاتك الصحية</div>
                      <div className="text-gray-500 text-sm">أدوية، مكملات، أجهزة طبية وأكثر...</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 transition-colors" />
                  </div>
                </button>
              </div>
            </div>

            {/* DiscountSlider */}
            <DiscountSlider />

            {/* Enhanced Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                {
                  icon: Users,
                  value: "50,000+",
                  label: "عميل راضٍ",
                },
                {
                  icon: Package,
                  value: "10,000+",
                  label: "منتج متاح",
                },
                {
                  icon: Clock,
                  value: "24/7",
                  label: "خدمة العملاء",
                },
                {
                  icon: Zap,
                  value: "30 دقيقة",
                  label: "متوسط التوصيل",
                },
              ].map((stat, index) => (
                <Card
                  key={index}
                  className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                >
                  <CardContent className="p-6 text-center relative z-10">
                    <div
                      className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                    >
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                    <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
                  </CardContent>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Card>
              ))}
            </div>

            {/* Featured Products Section */}
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">المنتجات المميزة</h2>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  اكتشف أفضل منتجاتنا المختارة بعناية لصحتك وعافيتك
                </p>
              </div>

              {/* Tوحيد تخطيط المنتجات المميزة ليكون متناسقاً */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 sm:gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                ))}
              </div>

              {/* زر عرض جميع المنتجات تمت إزالته */}
            </div>

            {/* Services Highlight */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                      <Stethoscope className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">ممرض منزلي</h3>
                      <p className="text-gray-600">خدمة تمريض احترافية في منزلك</p>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>ممرضين مرخصين ومؤهلين</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>خدمة 24/7 في جميع أنحاء المملكة</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>أسعار تنافسية وشفافة</span>
                    </li>
                  </ul>
                  <Button
                    className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-3 rounded-xl"
                    onClick={() => handleSectionChange("nurse")}
                  >
                    احجز ممرض الآن
                  </Button>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center">
                      <FlaskRound className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">تحليل منزلي</h3>
                      <p className="text-gray-600">تحاليل طبية دقيقة في راحة منزلك</p>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>نتائج دقيقة ومعتمدة</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>تقارير مفصلة خلال 24 ساعة</span>
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>جميع أنواع التحاليل متوفرة</span>
                    </li>
                  </ul>
                  <Button
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-3 rounded-xl"
                    onClick={() => handleSectionChange("lab")}
                  >
                    احجز تحليل الآن
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Customer Testimonials */}
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
                <p className="text-gray-600 text-lg">ماذا يقول عملاؤنا عن خدماتنا</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <img
                          src={testimonial.avatar || "/placeholder.svg"}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                          <div className="flex items-center gap-1">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{testimonial.comment}</p>
                      <div className="flex items-center gap-2 mt-4 text-emerald-600">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-sm font-medium">تقييم موثق</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>


            {/* Category Cards */}
            <CategoryCards onCategorySelect={handleSectionChange} />
          </div>
        )

      case "local":
      case "imported":
      case "rare":
      case "supplements":
      case "skincare":
      case "baby":
      case "medical":
      case "energy":
        const products = sampleProducts[activeSection as keyof typeof sampleProducts] || []
        const categoryTitle = categoryTitles[activeSection as keyof typeof categoryTitles] || "قسم جديد"

        return (
          <div className="space-y-6">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="text-right">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{categoryTitle}</h2>
                <p className="text-gray-600 mt-1 text-lg">{products.length} منتج متاح</p>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <SlidersHorizontal className="w-4 h-4" />
                  فلترة
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Filter className="w-4 h-4" />
                  ترتيب
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            {/* Tوحيد تخطيط منتجات الفئات ليكون متناسقاً */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>

            {/* Back to Categories Button */}
            <div className="text-center pt-6">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setActiveSection("home")}
                className="bg-transparent hover:bg-emerald-50 hover:border-emerald-300 px-8 py-4"
              >
                العودة إلى الصفحة الرئيسية
                <ArrowRight className="w-5 h-5 mr-2" />
              </Button>
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <AlertCircle className="w-20 h-20 text-gray-400 mx-auto mb-6" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">قسم غير متوفر</h2>
              <p className="text-gray-600 text-lg mb-8">هذا القسم قيد التطوير وسيكون متاحاً قريباً</p>
              <Button
                onClick={() => setActiveSection("home")}
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4"
              >
                العودة إلى الصفحة الرئيسية
              </Button>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Top Header */}
      <TopHeader
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        cartItemsCount={cartItems.length}
      />

      {/* Floating Medical Icons */}
      <FloatingMedicalIcons />

      {/* Main Content */}
  <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-28 mb-15">{renderContent()}</main>

      {/* Bottom Navigation - Only on Mobile */}
      <BottomNavbar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        cartItemsCount={cartItems.length}
      />

      {/* Overlays */}
      <SearchOverlay isOpen={showSearchOverlay} onClose={() => setShowSearchOverlay(false)} />
      <NurseRequestOverlay isOpen={showNurseRequestOverlay} onClose={() => setShowNurseRequestOverlay(false)} />
      <LabTestOverlay isOpen={showLabTestOverlay} onClose={() => setShowLabTestOverlay(false)} />
      <CartOverlay
        isOpen={showCartOverlay}
        onClose={() => setShowCartOverlay(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />
      {/* Removed AppointmentBookingOverlay */}
      {/* Chat Widget removed */}

      <Dialog open={sessionExpired}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-right">انتهت مدة تسجيل الدخول</DialogTitle>
          </DialogHeader>
          <div className="text-right text-gray-600">لقد انتهت مدة جلستك. يرجى إعادة تسجيل الدخول للمتابعة.</div>
          <DialogFooter>
            <Button
              onClick={() => {
                window.location.href = "/signin?reason=expired&redirect=/home"
              }}
              className="ml-auto"
            >
              موافق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
