"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, MapPin, User, Wallet, CreditCard, Upload, Clock, CheckCircle, Percent, X, AlertTriangle } from "lucide-react"
import Link from "next/link"

// Initial cart items data
const initialCartItems = [
  {
    id: "1",
    name: "باراسيتامول 500 مجم",
    price: 15,
    originalPrice: 20,
    quantity: 2,
    category: "أدوية محلية",
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: "2",
    name: "أموكسيسيلين 250 مجم",
    price: 35,
    originalPrice: 40,
    quantity: 1,
    category: "أدوية محلية",
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: "3",
    name: "فيتامين د3 1000 وحدة",
    price: 45,
    originalPrice: 50,
    quantity: 1,
    category: "فيتامينات",
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: "4",
    name: "بانادول إكسترا",
    price: 25,
    originalPrice: 30,
    quantity: 1,
    category: "أدوية محلية",
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: "5",
    name: "أوميغا 3 كبسولات",
    price: 60,
    originalPrice: 70,
    quantity: 1,
    category: "فيتامينات",
    image: "/placeholder.svg?height=50&width=50",
  },
]

// Mock discount cards
const mockDiscountCards = [
  {
    id: "1",
    title: "خصم 20% على الأدوية المحلية",
    description: "خصم على جميع الأدوية المحلية المتوفرة",
    discount: 20,
    validUntil: "2024-12-31",
    category: "أدوية محلية",
    minPurchase: 50,
    isActive: true,
  },
  {
    id: "2",
    title: "خصم 15% على المكملات الغذائية",
    description: "خصم خاص على الفيتامينات والمكملات",
    discount: 15,
    validUntil: "2024-12-31",
    category: "فيتامينات",
    minPurchase: 30,
    isActive: true,
  },
  {
    id: "3",
    title: "خصم 25% على الأدوية المستوردة",
    description: "خصم على جميع الأدوية المستوردة",
    discount: 25,
    validUntil: "2024-12-31",
    category: "أدوية مستوردة",
    minPurchase: 100,
    isActive: true,
  },
]

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    whatsappNumber: "",
    address: "",
    referenceNumber: "",
  })
  const [paymentMethod, setPaymentMethod] = useState("instapay")
  const [paymentProof, setPaymentProof] = useState<File | null>(null)
  const [paymentProofPreview, setPaymentProofPreview] = useState<string>("")
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [selectedDiscountCards, setSelectedDiscountCards] = useState<any[]>([])
  const [showDiscountModal, setShowDiscountModal] = useState(false)
  const [showRemovePopup, setShowRemovePopup] = useState(false)
  const [removedItemName, setRemovedItemName] = useState("")
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false)
  const [itemToDelete, setItemToDelete] = useState<any>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  const calculateOriginalSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.originalPrice || item.price) * item.quantity, 0)
  }

  const calculateProductDiscount = () => {
    return cartItems.reduce((sum, item) => {
      const originalPrice = item.originalPrice || item.price
      return sum + (originalPrice - item.price) * item.quantity
    }, 0)
  }

  const calculateCardDiscount = () => {
    if (selectedDiscountCards.length === 0) return 0
    
    let totalDiscount = 0
    
    selectedDiscountCards.forEach(card => {
      // Calculate discount for each item based on its category
      let applicableItemsTotal = 0
      
      cartItems.forEach(item => {
        if (item.category === card.category) {
          const itemTotal = item.price * item.quantity
          applicableItemsTotal += itemTotal
          const itemDiscount = (itemTotal * card.discount) / 100
          totalDiscount += itemDiscount
        }
      })
      
      // Check if minimum purchase is met for applicable items
      if (applicableItemsTotal < card.minPurchase) {
        // Remove discount for this card if minimum not met
        totalDiscount -= (applicableItemsTotal * card.discount) / 100
      }
    })
    
    return totalDiscount
  }

  const getApplicableItemsCount = (card: any) => {
    return cartItems.filter(item => item.category === card.category).length
  }

  const getApplicableItemsTotal = (card: any) => {
    return cartItems
      .filter(item => item.category === card.category)
      .reduce((sum, item) => sum + (item.price * item.quantity), 0)
  }

  const subtotal = calculateSubtotal()
  const originalSubtotal = calculateOriginalSubtotal()
  const productDiscount = calculateProductDiscount()
  const cardDiscount = calculateCardDiscount()
  const deliveryFee = 0 // Free delivery for now
  const total = subtotal - cardDiscount + deliveryFee

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPaymentProof(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setPaymentProofPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}
    if (!formData.fullName.trim()) newErrors.fullName = "الاسم الكامل مطلوب"
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = "رقم الهاتف مطلوب"
    if (!formData.address.trim()) newErrors.address = "العنوان مطلوب"
    if (!formData.referenceNumber.trim()) newErrors.referenceNumber = "الرقم المرجعي مطلوب"
    if (!paymentProof) newErrors.paymentProof = "صورة إثبات الدفع مطلوبة"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleDiscountCardSelect = (card: any) => {
    // Check if card is already selected
    const isAlreadySelected = selectedDiscountCards.some(selectedCard => selectedCard.id === card.id)
    
    if (isAlreadySelected) {
      // Remove card if already selected
      setSelectedDiscountCards(selectedDiscountCards.filter(selectedCard => selectedCard.id !== card.id))
    } else {
      // Add card if not selected
      setSelectedDiscountCards([...selectedDiscountCards, card])
    }
    setShowDiscountModal(false)
  }

  const handleRemoveDiscountCard = (cardId: string) => {
    setSelectedDiscountCards(selectedDiscountCards.filter(card => card.id !== cardId))
  }

  const handleRemoveItem = (itemId: string) => {
    const item = cartItems.find(item => item.id === itemId)
    if (item) {
      setItemToDelete(item)
      setShowDeleteConfirmModal(true)
    }
  }

  const confirmDeleteItem = async () => {
    if (itemToDelete) {
      setIsDeleting(true)
      setShowDeleteConfirmModal(false)
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Remove item from cart
      setCartItems(cartItems.filter(item => item.id !== itemToDelete.id))
      setRemovedItemName(itemToDelete.name)
      setShowRemovePopup(true)
      
      // Hide popup after 3 seconds
      setTimeout(() => {
        setShowRemovePopup(false)
        setRemovedItemName("")
      }, 3000)
      
      setIsDeleting(false)
      setItemToDelete(null)
    }
  }

  const cancelDeleteItem = () => {
    setShowDeleteConfirmModal(false)
    setItemToDelete(null)
  }

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId)
      return
    }
    
    // Update item quantity
    setCartItems(cartItems.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setOrderPlaced(true)
    console.log("Order submitted:", { 
      formData, 
      paymentMethod, 
      total, 
      items: cartItems, 
      paymentProof,
      discountCards: selectedDiscountCards 
    })
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4">
        <Card className="w-full max-w-md text-center shadow-lg">
          <CardContent className="p-8 flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">تم إتمام الطلب بنجاح!</h2>
            <p className="text-gray-600 mb-4 text-center">جاري تنفيذ طلبك الآن...</p>

            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6 w-full">
              <div className="flex items-center justify-center gap-2 text-emerald-700 mb-2">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">وقت التوصيل المتوقع</span>
              </div>
              <p className="text-emerald-800 font-bold text-lg">سوف يصل الطلب خلال 30 دقيقة</p>
            </div>

            <div className="text-sm text-gray-500 mb-6 space-y-1">
              <p>رقم الطلب: #ORD-{Date.now().toString().slice(-6)}</p>
              <p>المبلغ المدفوع: {total} ج.م</p>
            </div>

            <Link href="/home" passHref>
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white w-full">العودة إلى الرئيسية</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Summary */}
        <Card className="lg:col-span-1 shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-emerald-600" />
              ملخص الطلب ({cartItems.length} عناصر)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingCart className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">السلة فارغة</h3>
                <p className="text-sm text-gray-600 mb-4">لم تقم بإضافة أي منتجات إلى السلة بعد</p>
                <Button 
                  onClick={() => window.location.href = '/home'}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  تصفح المنتجات
                </Button>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 group relative">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-md border flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 text-sm truncate">{item.name}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge variant="outline" className="text-xs flex-shrink-0">
                      {item.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-600">الكمية:</span>
                      <div className="flex items-center border rounded-md">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="h-6 w-6 p-0 text-gray-500 hover:text-gray-700"
                        >
                          <span className="text-xs">-</span>
                        </Button>
                        <span className="text-xs px-2 min-w-[20px] text-center">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="h-6 w-6 p-0 text-gray-500 hover:text-gray-700"
                        >
                          <span className="text-xs">+</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-emerald-600 text-sm flex-shrink-0">{(item.price * item.quantity).toFixed(2)} ج.م</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveItem(item.id)}
                    className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
              </>
            )}
            <Separator />
            
            {/* Discount Cards Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">بطاقات الخصم:</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDiscountModal(true)}
                  className="text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                >
                  <Percent className="w-4 h-4 ml-1" />
                  إضافة خصم
                </Button>
              </div>
              
              {/* Selected Discount Cards */}
              {selectedDiscountCards.length > 0 && (
                <div className="space-y-2">
                  {selectedDiscountCards.map((card) => (
                    <div key={card.id} className="flex items-center justify-between p-2 bg-emerald-50 rounded-md">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                          {card.discount}% خصم
                        </Badge>
                        <span className="text-xs text-gray-600">- {card.category}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveDiscountCard(card.id)}
                        className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Separator />
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>المجموع الفرعي:</span>
                <span>{subtotal.toFixed(2)} ج.م</span>
              </div>
              {productDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>خصم المنتجات:</span>
                  <span>-{productDiscount.toFixed(2)} ج.م</span>
                </div>
              )}
              {cardDiscount > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-emerald-600">
                    <span>خصم البطاقات:</span>
                    <span>-{cardDiscount.toFixed(2)} ج.م</span>
                  </div>
                  <div className="text-xs text-emerald-600 pr-4">
                    {selectedDiscountCards.map((card, index) => (
                      <div key={card.id}>
                        {card.discount}% على {getApplicableItemsCount(card)} منتج من فئة "{card.category}"
                        {index < selectedDiscountCards.length - 1 && <br />}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex justify-between">
                <span>رسوم التوصيل:</span>
                <span className="text-green-600">مجاني</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg text-gray-900">
                <span>المجموع الكلي:</span>
                <span>{total.toFixed(2)} ج.م</span>
              </div>
              {selectedDiscountCards.map((card) => {
                const applicableTotal = getApplicableItemsTotal(card)
                if (applicableTotal < card.minPurchase) {
                  return (
                    <div key={card.id} className="text-sm text-orange-600 bg-orange-50 p-2 rounded-md">
                      <AlertTriangle className="w-4 h-4 inline ml-1" />
                      الحد الأدنى للشراء من فئة "{card.category}": {card.minPurchase} ج.م
                      <br />
                      <span className="text-xs">
                        المبلغ الحالي: {applicableTotal.toFixed(2)} ج.م
                      </span>
                    </div>
                  )
                }
                return null
              })}
            </div>
          </CardContent>
        </Card>

        {/* Checkout Form */}
        <Card className="lg:col-span-2 shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-emerald-600" />
              إتمام الطلب
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <User className="w-5 h-5 text-teal-600" />
                  معلوماتك الشخصية
                </h3>
                <div>
                  <Label htmlFor="fullName">الاسم الكامل</Label>
                  <Input
                    id="fullName"
                    placeholder="أدخل اسمك الكامل"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={errors.fullName ? "border-red-500" : ""}
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <Label htmlFor="phoneNumber">رقم الهاتف</Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    placeholder="مثال: 05xxxxxxxx"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className={errors.phoneNumber ? "border-red-500" : ""}
                  />
                  {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
                </div>
                <div>
                  <Label htmlFor="whatsappNumber">رقم الواتساب (اختياري)</Label>
                  <Input
                    id="whatsappNumber"
                    type="tel"
                    placeholder="اختياري: 05xxxxxxxx"
                    value={formData.whatsappNumber}
                    onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-teal-600" />
                  عنوان التوصيل
                </h3>
                <div>
                  <Label htmlFor="address">العنوان التفصيلي</Label>
                  <Input
                    id="address"
                    placeholder="مثال: شارع الملك فهد، حي النرجس، مبنى رقم 10، شقة 5"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className={errors.address ? "border-red-500" : ""}
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-teal-600" />
                  طريقة الدفع
                </h3>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  <Label
                    htmlFor="instapay"
                    className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <RadioGroupItem value="instapay" id="instapay" />
                    <div className="w-20 h-12 rounded overflow-hidden">
                      <img 
                        src="/instapay-logo.png" 
                        alt="InstaPay" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <span className="font-medium">InstaPay</span>
                      <p className="text-sm text-gray-600">الدفع الفوري عبر InstaPay</p>
                    </div>
                  </Label>
                  <Label
                    htmlFor="cash_wallet"
                    className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <RadioGroupItem value="cash_wallet" id="cash_wallet" />
                    <div className="w-20 h-12 rounded overflow-hidden">
                      <img 
                        src="/vodafone-cash-logo.png" 
                        alt="Vodafone Cash" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <span className="font-medium">فودافون كاش</span>
                      <p className="text-sm text-gray-600">الدفع عبر فودافون كاش</p>
                    </div>
                  </Label>
                </RadioGroup>
              </div>

              {/* Payment Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">تفاصيل الدفع</h3>

                {/* Reference Number */}
                <div>
                  <Label htmlFor="referenceNumber">الرقم المرجعي للعملية</Label>
                  <Input
                    id="referenceNumber"
                    placeholder="أدخل الرقم المرجعي لعملية الدفع"
                    value={formData.referenceNumber}
                    onChange={(e) => setFormData({ ...formData, referenceNumber: e.target.value })}
                    className={errors.referenceNumber ? "border-red-500" : ""}
                  />
                  {errors.referenceNumber && <p className="text-red-500 text-sm mt-1">{errors.referenceNumber}</p>}
                </div>

                {/* Payment Proof Upload */}
                <div>
                  <Label htmlFor="paymentProof">صورة إثبات الدفع</Label>
                  <div className="mt-2">
                    <div className="flex items-center justify-center w-full">
                      <label
                        htmlFor="paymentProof"
                        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                          errors.paymentProof ? "border-red-500" : "border-gray-300"
                        }`}
                      >
                        {paymentProofPreview ? (
                          <img
                            src={paymentProofPreview || "/placeholder.svg"}
                            alt="Payment proof"
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-4 text-gray-500" />
                            <p className="mb-2 text-sm text-gray-500">
                              <span className="font-semibold">اضغط لرفع الصورة</span>
                            </p>
                            <p className="text-xs text-gray-500">PNG, JPG أو JPEG (الحد الأقصى 10MB)</p>
                          </div>
                        )}
                        <input
                          id="paymentProof"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handleFileUpload}
                        />
                      </label>
                    </div>
                    {errors.paymentProof && <p className="text-red-500 text-sm mt-1">{errors.paymentProof}</p>}
                  </div>
                </div>

                {/* Payment Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">تعليمات الدفع:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>
                      • قم بتحويل المبلغ <span className="font-bold text-blue-900">{total.toFixed(2)} ج.م</span> عبر {paymentMethod === "instapay" ? "InstaPay" : "فودافون كاش"}
                    </li>
                    <li>• احتفظ بالرقم المرجعي للعملية</li>
                    <li>• التقط صورة واضحة لإثبات الدفع</li>
                    <li>• أدخل الرقم المرجعي وارفع الصورة أعلاه</li>
                  </ul>
                  {selectedDiscountCards.length > 0 && (
                    <div className="mt-3 p-2 bg-emerald-100 border border-emerald-200 rounded-md">
                      <p className="text-xs text-emerald-800">
                        <span className="font-semibold">ملاحظة:</span> تم تطبيق {selectedDiscountCards.length} بطاقة خصم
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3"
                disabled={isSubmitting}
              >
                {isSubmitting ? "جاري إتمام الطلب..." : `تأكيد الطلب (${total.toFixed(2)} ج.م)`}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Discount Cards Modal */}
      {showDiscountModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">اختر بطاقة الخصم</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDiscountModal(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                {mockDiscountCards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => handleDiscountCardSelect(card)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedDiscountCards.some(selectedCard => selectedCard.id === card.id)
                        ? "border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200"
                        : subtotal >= card.minPurchase
                        ? "border-emerald-200 hover:border-emerald-300 hover:bg-emerald-50"
                        : "border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{card.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{card.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {card.category}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            الحد الأدنى: {card.minPurchase} ج.م
                          </span>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-sm font-bold text-white">{card.discount}</div>
                            <div className="text-xs text-white/80">%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {(() => {
                      const applicableItems = cartItems.filter(item => item.category === card.category)
                      const applicableTotal = applicableItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
                      const needed = card.minPurchase - applicableTotal
                      
                      if (applicableItems.length === 0) {
                        return (
                          <div className="text-xs text-gray-500 mt-2">
                            لا توجد منتجات من فئة "{card.category}" في السلة
                          </div>
                        )
                      } else if (applicableTotal < card.minPurchase) {
                        return (
                          <div className="text-xs text-orange-600 mt-2">
                            <AlertTriangle className="w-3 h-3 inline ml-1" />
                            تحتاج {needed.toFixed(2)} ج.م إضافية من فئة "{card.category}"
                          </div>
                        )
                      } else {
                        return (
                          <div className="text-xs text-emerald-600 mt-2">
                            <CheckCircle className="w-3 h-3 inline ml-1" />
                            متاح على {applicableItems.length} منتج ({applicableTotal.toFixed(2)} ج.م)
                          </div>
                        )
                      }
                    })()}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirmModal && itemToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">تأكيد الإزالة</h3>
            <p className="text-sm text-gray-600 mb-4">
              هل تريد إزالة "{itemToDelete.name}" من السلة؟
            </p>
            <div className="flex gap-3">
              <Button 
                onClick={cancelDeleteItem}
                variant="outline"
                className="flex-1"
              >
                إلغاء
              </Button>
              <Button 
                onClick={confirmDeleteItem}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              >
                إزالة
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Loading Screen */}
      {isDeleting && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl">
            {/* Animated Loading Container */}
            <div className="relative mb-6">
              <div className="w-24 h-24 mx-auto relative">
                {/* Loading Background */}
                <div className="absolute inset-0 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg 
                    className="w-12 h-12 text-emerald-400 animate-pulse" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                  </svg>
                </div>
                
                {/* Medicine Pill Animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-4 bg-emerald-500 rounded-full animate-bounce">
                    <div className="w-2 h-2 bg-white rounded-full mx-auto mt-1"></div>
                  </div>
                </div>
                
                {/* Loading Spinner */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
                </div>
              </div>
            </div>
            
            {/* Loading Text */}
            <h3 className="text-xl font-semibold text-gray-900 mb-2">جاري إزالة المنتج</h3>
            <p className="text-sm text-gray-600 mb-4">
              يرجى الانتظار قليلاً...
            </p>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
            </div>
            
            {/* Animated Dots */}
            <div className="flex justify-center space-x-1">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        </div>
      )}

      {/* Remove Item Popup */}
      {showRemovePopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">تم إزالة المنتج</h3>
            <p className="text-sm text-gray-600 mb-4">
              تم إزالة "{removedItemName}" من السلة بنجاح
            </p>
            <Button 
              onClick={() => setShowRemovePopup(false)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              موافق
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
