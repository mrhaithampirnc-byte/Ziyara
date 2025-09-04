"use client"

import { Card, CardContent } from "@/components/ui/card"
import { FlaskConical, Microscope, Baby, Sparkles, Zap, Shield, Pill, Stethoscope } from "lucide-react"

interface CategoryCardsProps {
  onCategorySelect: (category: string) => void
}

export default function CategoryCards({ onCategorySelect }: CategoryCardsProps) {
  const categories = [
    {
      id: "local",
      name: "الأدوية المحلية",
      icon: Pill, // استبدال "logo" بأيقونة الحبوب المناسبة
      description: "أدوية محلية عالية الجودة",
      color: "bg-emerald-100 text-emerald-600",
      count: "500+",
    },
    {
      id: "imported",
      name: "الأدوية المستوردة",
      icon: Shield,
      description: "أدوية مستوردة أصلية",
      color: "bg-blue-100 text-blue-600",
      count: "300+",
    },
    {
      id: "rare",
      name: "الأدوية النادرة",
      icon: Sparkles,
      description: "أدوية نادرة ومتخصصة",
      color: "bg-purple-100 text-purple-600",
      count: "50+",
    },
    {
      id: "supplements",
      name: "المكملات الغذائية",
      icon: Pill, // استبدال "logo" بأيقونة الحبوب المناسبة
      description: "فيتامينات ومكملات صحية",
      color: "bg-green-100 text-green-600",
      count: "200+",
    },
    {
      id: "skincare",
      name: "العناية بالبشرة",
      icon: Sparkles,
      description: "منتجات العناية والجمال",
      color: "bg-pink-100 text-pink-600",
      count: "150+",
    },
    {
      id: "baby",
      name: "منتجات الأطفال",
      icon: Baby,
      description: "منتجات آمنة للأطفال",
      color: "bg-yellow-100 text-yellow-600",
      count: "100+",
    },
    {
      id: "medical",
      name: "الأجهزة الطبية",
      icon: FlaskConical,
      description: "أجهزة طبية حديثة",
      color: "bg-orange-100 text-orange-600",
      count: "80+",
    },
    {
      id: "energy",
      name: "مقويات الطاقة",
      icon: Zap,
      description: "منتجات الطاقة والحيوية",
      color: "bg-red-100 text-red-600",
      count: "60+",
    },
    {
      id: "nurse-request",
      name: "طلب ممرض",
      icon: Stethoscope, // استبدال "logo" بأيقونة السماعة الطبية المناسبة
      description: "احجز ممرضاً منزلياً",
      color: "bg-teal-100 text-teal-600",
      count: "24/7",
    },
    {
      id: "lab-tests",
      name: "تحاليل مخبرية",
      icon: Microscope,
      description: "احجز تحاليلك المنزلية",
      color: "bg-cyan-100 text-cyan-600",
      count: "30+",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">استكشف الفئات</h2>
        <p className="text-gray-600">اختر من مجموعة واسعة من المنتجات والخدمات الصحية</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
        {categories.map((category) => (
          <Card
            key={category.id}
            className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-lg hover:-translate-y-1"
            onClick={() => {
              if (category.id === "lab-tests") {
                window.location.href = "/lab-test"
              } else if (category.id === "nurse-request") {
                window.location.href = "/nurse-request"
              } else {
                onCategorySelect(category.id)
              }
            }}
          >
            <CardContent className="p-4 sm:p-6 flex flex-col items-center text-center">
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mb-4 ${category.color} group-hover:scale-110 transition-transform duration-300`}
              >
                <category.icon className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>

              <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base leading-tight">{category.name}</h3>

              <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2">{category.description}</p>

              <div className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                {category.count}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
