"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X, MapPin, Star, Shield, Calendar, Stethoscope } from "lucide-react"

interface NurseRequestOverlayProps {
  isOpen: boolean
  onClose: () => void
}

const availableNurses = [
  {
    id: "1",
    name: "أحمد محمد الأحمدي",
    experience: 8,
    location: "الرياض - حي النرجس",
    rating: 4.9,
    reviews: 156,
    avatar: "/placeholder.svg?height=80&width=80&text=أ",
    specialties: ["حقن", "قياس ضغط", "رعاية مسنين"],
    price: 150,
    isAvailable: true,
    isVerified: true,
  },
  {
    id: "2",
    name: "فاطمة علي السالم",
    experience: 12,
    location: "جدة - حي الزهراء",
    rating: 4.8,
    reviews: 203,
    avatar: "/placeholder.svg?height=80&width=80&text=ف",
    specialties: ["رعاية أطفال", "علاج طبيعي", "حقن"],
    price: 180,
    isAvailable: false,
    isVerified: true,
  },
  {
    id: "3",
    name: "خالد عبدالله القحطاني",
    experience: 6,
    location: "الدمام - حي الفيصلية",
    rating: 4.7,
    reviews: 89,
    avatar: "/placeholder.svg?height=80&width=80&text=خ",
    specialties: ["قياس سكر", "ضمادات", "حقن"],
    price: 140,
    isAvailable: true,
    isVerified: true,
  },
]

export function NurseRequestOverlay({ isOpen, onClose }: NurseRequestOverlayProps) {
  const [selectedNurse, setSelectedNurse] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    patientName: "",
    phone: "",
    address: "",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Nurse request submitted:", { ...formData, nurseId: selectedNurse })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">طلب ممرض منزلي</h2>
              <p className="text-gray-600 mt-1">احجز خدمة تمريض احترافية في منزلك</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-6 h-6" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Available Nurses */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">اختر الممرض المناسب</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableNurses.map((nurse) => (
                <Card
                  key={nurse.id}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedNurse === nurse.id ? "ring-2 ring-emerald-500 border-emerald-500" : "hover:shadow-lg"
                  } ${!nurse.isAvailable ? "opacity-60" : ""}`}
                  onClick={() => nurse.isAvailable && setSelectedNurse(nurse.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={nurse.avatar || "/placeholder.svg"}
                        alt={nurse.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-gray-900 text-sm">{nurse.name}</h4>
                          {nurse.isVerified && <Shield className="w-4 h-4 text-emerald-500" />}
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-gray-600">
                            {nurse.rating} ({nurse.reviews})
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{nurse.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Stethoscope className="w-3 h-3" />
                        <span>{nurse.experience} سنوات خبرة</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-3">
                      {nurse.specialties.slice(0, 2).map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="text-lg font-bold text-emerald-600">{nurse.price} ر.س/ساعة</div>
                      <div
                        className={`text-xs px-2 py-1 rounded-full ${
                          nurse.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}
                      >
                        {nurse.isAvailable ? "متاح" : "مشغول"}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Booking Form */}
          {selectedNurse && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  تفاصيل الحجز
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="patientName">اسم المريض</Label>
                      <Input
                        id="patientName"
                        value={formData.patientName}
                        onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                        placeholder="أدخل اسم المريض"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">رقم الهاتف</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="05xxxxxxxx"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">العنوان</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="أدخل العنوان التفصيلي"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="serviceType">نوع الخدمة المطلوبة</Label>
                    <Select
                      value={formData.serviceType}
                      onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر نوع الخدمة" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="injection">حقن</SelectItem>
                        <SelectItem value="blood-pressure">قياس ضغط الدم</SelectItem>
                        <SelectItem value="blood-sugar">قياس السكر</SelectItem>
                        <SelectItem value="wound-care">تضميد الجروح</SelectItem>
                        <SelectItem value="elderly-care">رعاية المسنين</SelectItem>
                        <SelectItem value="child-care">رعاية الأطفال</SelectItem>
                        <SelectItem value="physiotherapy">علاج طبيعي</SelectItem>
                        <SelectItem value="other">أخرى</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="preferredDate">التاريخ المفضل</Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="preferredTime">الوقت المفضل</Label>
                      <Input
                        id="preferredTime"
                        type="time"
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="notes">ملاحظات إضافية</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="أي ملاحظات أو تعليمات خاصة"
                    />
                  </div>

                  <div className="flex gap-4">
                    <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                      تأكيد الحجز
                    </Button>
                    <Button type="button" variant="outline" onClick={onClose}>
                      إلغاء
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
