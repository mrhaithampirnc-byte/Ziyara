"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import ProfileHeader from "@/components/profile-header"
import ProfileStats from "@/components/profile-stats"
import DiscountCard from "@/components/discount-card"
import FloatingMedicalIcons from "@/components/floating-medical-icons"
import { ArrowRight, Package, CreditCard, User, Calendar, CheckCircle, Clock, XCircle, Star, Gift, ShoppingCart, X, Stethoscope, FlaskConical } from "lucide-react"
import { getApiBaseUrl, apiFetch } from "@/lib/api"
import { clearClientSession } from "@/lib/session"

// Mock data for orders
const mockOrders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    status: "delivered",
    total: 125.5,
    items: [
      { name: "باراسيتامول 500 مجم", quantity: 2, price: 30 },
      { name: "فيتامين د3", quantity: 1, price: 65.5 },
    ],
  },
  {
    id: "ORD-002",
    date: "2024-01-10",
    status: "processing",
    total: 89.0,
    items: [{ name: "أموكسيسيلين", quantity: 1, price: 89 }],
  },
  {
    id: "ORD-003",
    date: "2024-01-05",
    status: "cancelled",
    total: 45.0,
    items: [{ name: "شراب الكحة", quantity: 1, price: 45 }],
  },
]

// Mock discount cards data
const mockDiscountCards = [
  {
    id: "1",
    title: "خصم 20% على الأدوية المحلية",
    description: "خصم على جميع الأدوية المحلية المتوفرة",
    discount: 20,
    validUntil: "2024-02-28",
    category: "أدوية محلية",
    minPurchase: 100,
    isActive: true,
    isUsed: false,
    usedAt: null,
  },
  {
    id: "2",
    title: "خصم 15% على المكملات الغذائية",
    description: "خصم خاص على الفيتامينات والمكملات",
    discount: 15,
    validUntil: "2024-03-15",
    category: "مكملات غذائية",
    minPurchase: 150,
    isActive: true,
    isUsed: true,
    usedAt: "2024-01-20",
  },
  {
    id: "3",
    title: "خصم 25% على الأدوية المستوردة",
    description: "عرض محدود على الأدوية المستوردة",
    discount: 25,
    validUntil: "2024-01-30",
    category: "أدوية مستوردة",
    minPurchase: 200,
    isActive: false,
    isUsed: false,
    usedAt: null,
  },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [selectedCard, setSelectedCard] = useState<any>(null)
  const [showOrderDetails, setShowOrderDetails] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [showReorderModal, setShowReorderModal] = useState(false)
  const [discountCards, setDiscountCards] = useState(mockDiscountCards)
  const [cardFilter, setCardFilter] = useState<'all' | 'available' | 'used'>('all')

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "processing":
        return <Clock className="w-4 h-4 text-yellow-600" />
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-600" />
      default:
        return <Package className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "delivered":
        return "تم التسليم"
      case "processing":
        return "قيد المعالجة"
      case "cancelled":
        return "ملغي"
      default:
        return "غير محدد"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getFilteredCards = () => {
    switch (cardFilter) {
      case 'available':
        return discountCards.filter(card => card.isActive && !card.isUsed)
      case 'used':
        return discountCards.filter(card => card.isUsed)
      default:
        return discountCards
    }
  }

  const handleUseDiscountCard = (card: any) => {
    // تحديث حالة البطاقة لتكون مستخدمة
    const updatedCards = discountCards.map(c => {
      if (c.id === card.id) {
        return {
          ...c,
          isUsed: true,
          usedAt: new Date().toISOString().split('T')[0] // تاريخ اليوم
        }
      }
      return c
    })
    
    // تحديث state البطاقات
    setDiscountCards(updatedCards)
    
    // في التطبيق الحقيقي، ستقوم بحفظ هذه التغييرات في قاعدة البيانات
    // await apiFetch('/discount-cards/use', { method: 'POST', body: { cardId: card.id } })
    
    setSelectedCard(card)
    setShowSuccessMessage(true)
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false)
      setSelectedCard(null)
    }, 3000)
  }

  const handleViewOrderDetails = (order: any) => {
    setSelectedOrder(order)
    setShowOrderDetails(true)
  }

  const handleReorder = (order: any) => {
    setSelectedOrder(order)
    setShowReorderModal(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 relative">
      <FloatingMedicalIcons />


      <div className="container mx-auto px-4 py-4 sm:py-6 lg:py-8 max-w-7xl">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <Button
            variant="ghost"
            onClick={() => window.history.back()}
            className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 p-2 sm:p-3"
          >
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
            العودة
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-red-600 border-red-200 hover:bg-red-50"
            onClick={async () => {
              try {
                const apiBase = getApiBaseUrl()
                if (apiBase) {
                  await apiFetch('/auth/logout', { method: 'POST' })
                }
              } catch {}
              // Clear client cookie used by middleware
              clearClientSession()
              window.location.href = '/signin'
            }}
          >
            خروج
          </Button>
        </div>

        {/* Profile Header */}
        <ProfileHeader />

        {/* Profile Stats */}
        <ProfileStats />

        {/* Main Content Tabs */}
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardContent className="p-4 sm:p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="flex w-full mb-6 sm:mb-8 bg-gray-100 p-1 rounded-xl h-auto overflow-x-auto flex-nowrap gap-2">
                <TabsTrigger
                  value="overview"
                  className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 sm:py-3 px-2 sm:px-4 min-h-[44px] sm:min-h-[60px] data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm rounded-lg transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-medium">نظرة عامة</span>
                </TabsTrigger>
                <TabsTrigger
                  value="orders"
                  className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 sm:py-3 px-2 sm:px-4 min-h-[44px] sm:min-h-[60px] data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm rounded-lg transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  <Package className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-medium">الطلبات</span>
                </TabsTrigger>
                <TabsTrigger
                  value="discounts"
                  className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 sm:py-3 px-2 sm:px-4 min-h-[44px] sm:min-h-[60px] data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm rounded-lg transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-medium">بطاقات الخصم</span>
                </TabsTrigger>
                <TabsTrigger
                  value="services"
                  className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 sm:py-3 px-2 sm:px-4 min-h-[44px] sm:min-h-[60px] data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm rounded-lg transition-all text-xs sm:text-sm whitespace-nowrap"
                >
                  <Stethoscope className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-medium">الخدمات المنزلية</span>
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Personal Information */}
                  <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-emerald-800 mb-4 flex items-center gap-2">
                        <User className="w-5 h-5" />
                        المعلومات الشخصية
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">الاسم الكامل:</span>
                          <span className="font-medium">أحمد محمد علي</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">رقم الهاتف:</span>
                          <span className="font-medium">+20 123 456 7890</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">البريد الإلكتروني:</span>
                          <span className="font-medium">ahmed@example.com</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">تاريخ التسجيل:</span>
                          <span className="font-medium">15 يناير 2024</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
                        <Calendar className="w-5 h-5" />
                        النشاط الأخير
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">تم تسليم الطلب #ORD-001</p>
                            <p className="text-xs text-gray-600">منذ 3 أيام</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                          <Gift className="w-4 h-4 text-purple-600" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">تم إضافة بطاقة خصم جديدة</p>
                            <p className="text-xs text-gray-600">منذ 5 أيام</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/60 rounded-lg">
                          <Star className="w-4 h-4 text-yellow-600" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">تم تقييم منتج</p>
                            <p className="text-xs text-gray-600">منذ أسبوع</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-gray-900">طلباتي</h3>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                    {mockOrders.length} طلب
                  </Badge>
                </div>

                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <Card key={order.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-lg">طلب رقم {order.id}</h4>
                              <Badge className={`${getStatusColor(order.status)} border-0`}>
                                <div className="flex items-center gap-1">
                                  {getStatusIcon(order.status)}
                                  {getStatusText(order.status)}
                                </div>
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {new Date(order.date).toLocaleDateString("ar-EG")}
                              </div>
                              <div className="flex items-center gap-2">
                                <Package className="w-4 h-4" />
                                {order.items.length} منتج
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-emerald-600">{order.total.toFixed(2)} جنيه</span>
                              </div>
                            </div>

                            <div className="space-y-1">
                              {order.items.map((item, index) => (
                                <div key={index} className="text-sm text-gray-700">
                                  {item.name} × {item.quantity}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleViewOrderDetails(order)}
                            >
                              عرض التفاصيل
                            </Button>
                            {order.status === "delivered" && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleReorder(order)}
                              >
                                إعادة الطلب
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Discount Cards Tab */}
              <TabsContent value="discounts" className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">بطاقات الخصم</h3>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                      {discountCards.filter((card) => card.isActive && !card.isUsed).length} متاحة
                    </Badge>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {discountCards.filter((card) => card.isUsed).length} مستخدمة
                    </Badge>
                  </div>
                </div>

                {/* Filter Buttons */}
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={cardFilter === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCardFilter('all')}
                    className={cardFilter === 'all' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                  >
                    جميع البطاقات
                  </Button>
                  <Button
                    variant={cardFilter === 'available' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCardFilter('available')}
                    className={cardFilter === 'available' ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                  >
                    متاحة للاستخدام
                  </Button>
                  <Button
                    variant={cardFilter === 'used' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCardFilter('used')}
                    className={cardFilter === 'used' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                  >
                    مستخدمة
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {getFilteredCards().map((card) => (
                    <DiscountCard key={card.id} card={card} onUseCard={handleUseDiscountCard} />
                  ))}
                </div>
              </TabsContent>

              {/* Home Services Tab */}
              <TabsContent value="services" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-gray-900">الخدمات المنزلية</h3>
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                    إدارة الطلبات
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nurse Requests */}
                  <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <Stethoscope className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-blue-900">طلبات الممرض</h4>
                          <p className="text-sm text-blue-700">تابع وإدارة طلبات الممرض المنزلي</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-blue-700">الطلبات النشطة:</span>
                          <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">
                            3 طلبات
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-blue-700">آخر طلب:</span>
                          <span className="text-blue-900 font-medium">منذ يومين</span>
                        </div>
                      </div>
                      <Button 
                        onClick={() => window.location.href = '/nurse-requests'}
                        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        عرض الطلبات
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Lab Test Requests */}
                  <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                          <FlaskConical className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-purple-900">طلبات التحليل</h4>
                          <p className="text-sm text-purple-700">تابع وإدارة طلبات التحليل المنزلي</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-purple-700">الطلبات النشطة:</span>
                          <Badge variant="outline" className="bg-purple-100 text-purple-800 border-purple-200">
                            2 طلبات
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-purple-700">آخر طلب:</span>
                          <span className="text-purple-900 font-medium">منذ 5 أيام</span>
                        </div>
                      </div>
                      <Button 
                        onClick={() => window.location.href = '/lab-requests'}
                        className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white"
                      >
                        عرض الطلبات
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold text-emerald-900 mb-4">إجراءات سريعة</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Button 
                        variant="outline"
                        onClick={() => window.location.href = '/nurse-request'}
                        className="justify-start h-auto p-4 bg-white/50 hover:bg-white/80 border-emerald-300"
                      >
                        <div className="flex items-center gap-3">
                          <Stethoscope className="w-5 h-5 text-emerald-600" />
                          <div className="text-right">
                            <div className="font-medium text-emerald-900">طلب ممرض جديد</div>
                            <div className="text-sm text-emerald-700">احجز ممرض منزلي</div>
                          </div>
                        </div>
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => window.location.href = '/lab-test'}
                        className="justify-start h-auto p-4 bg-white/50 hover:bg-white/80 border-emerald-300"
                      >
                        <div className="flex items-center gap-3">
                          <FlaskConical className="w-5 h-5 text-emerald-600" />
                          <div className="text-right">
                            <div className="font-medium text-emerald-900">طلب تحليل جديد</div>
                            <div className="text-sm text-emerald-700">احجز تحليل منزلي</div>
                          </div>
                        </div>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Success Message */}
      {showSuccessMessage && selectedCard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">تم استخدام البطاقة بنجاح!</h3>
            <p className="text-sm text-gray-600 mb-4">
              تم تطبيق خصم {selectedCard.discount}% على طلبك القادم
            </p>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
              <p className="text-xs text-emerald-700">
                <strong>ملاحظة:</strong> هذه البطاقة لن تكون متاحة للاستخدام مرة أخرى
              </p>
            </div>
            <div className="space-y-2">
              <Button 
                onClick={() => window.location.href = '/checkout'}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                الذهاب إلى صفحة الدفع
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowSuccessMessage(false)}
                className="w-full"
              >
                إغلاق
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">تفاصيل الطلب #{selectedOrder.id}</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowOrderDetails(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Order Status */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">حالة الطلب</h4>
                    <p className="text-sm text-gray-600">تم الطلب في {new Date(selectedOrder.date).toLocaleDateString("ar-EG")}</p>
                  </div>
                  <Badge className={`${getStatusColor(selectedOrder.status)} border-0`}>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(selectedOrder.status)}
                      {getStatusText(selectedOrder.status)}
                    </div>
                  </Badge>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-4">المنتجات المطلوبة</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Package className="w-6 h-6 text-gray-500" />
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900">{item.name}</h5>
                          <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-emerald-600">{item.price} ج.م</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">المجموع الكلي</span>
                  <span className="text-xl font-bold text-emerald-600">{selectedOrder.total.toFixed(2)} ج.م</span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <Button 
                  variant="outline"
                  onClick={() => setShowOrderDetails(false)}
                  className="flex-1"
                >
                  إغلاق
                </Button>
                {selectedOrder.status === "delivered" && (
                  <Button 
                    onClick={() => {
                      setShowOrderDetails(false)
                      handleReorder(selectedOrder)
                    }}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                  >
                    إعادة الطلب
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reorder Modal */}
      {showReorderModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">إعادة الطلب</h3>
            <p className="text-sm text-gray-600 mb-4">
              هل تريد إضافة {selectedOrder.items.length} منتج من طلبك السابق إلى السلة؟
            </p>
            <div className="space-y-2">
              <Button 
                onClick={() => {
                  // Here you would typically add items to cart
                  // For now, we'll just redirect to checkout
                  window.location.href = '/checkout'
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                إضافة للسلة والذهاب للدفع
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowReorderModal(false)}
                className="w-full"
              >
                إلغاء
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
