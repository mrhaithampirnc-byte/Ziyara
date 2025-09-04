"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Package, Award, Lock, Unlock, Gift, Zap } from "lucide-react"

export default function ProfileStats() {
  const [animatedValues, setAnimatedValues] = useState({
    totalSpent: 0,
    completedOrders: 0,
    loyaltyPoints: 0,
    savedAmount: 0,
  })

  const targetValues = {
    totalSpent: 1200,
    completedOrders: 24,
    loyaltyPoints: 2400,
    savedAmount: 180,
  }

  const requiredForDiscount = 1500
  const progressPercentage = (targetValues.totalSpent / requiredForDiscount) * 100
  const remainingAmount = requiredForDiscount - targetValues.totalSpent
  const isDiscountUnlocked = targetValues.totalSpent >= requiredForDiscount

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedValues({
        totalSpent: Math.floor(targetValues.totalSpent * progress),
        completedOrders: Math.floor(targetValues.completedOrders * progress),
        loyaltyPoints: Math.floor(targetValues.loyaltyPoints * progress),
        savedAmount: Math.floor(targetValues.savedAmount * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedValues(targetValues)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [])

  const statsCards = [
    {
      title: "إجمالي المشتريات",
      value: animatedValues.totalSpent,
      unit: "جنيه",
      icon: TrendingUp,
      color: "emerald",
      bgGradient: "from-emerald-500 to-teal-600",
      progress: 80,
      subtitle: "من أصل 1,500 جنيه للحصول على بطاقات الخصم",
    },
    {
      title: "الطلبات المكتملة",
      value: animatedValues.completedOrders,
      unit: "طلب",
      icon: Package,
      color: "blue",
      bgGradient: "from-blue-500 to-indigo-600",
      progress: 80,
      subtitle: "6 طلبات إضافية للوصول للمستوى التالي",
    },
    {
      title: "نقاط المكافآت",
      value: animatedValues.loyaltyPoints,
      unit: "نقطة",
      icon: Zap,
      color: "purple",
      bgGradient: "from-purple-500 to-pink-600",
      progress: 60,
      subtitle: "استخدم النقاط للحصول على خصومات",
    },
    {
      title: "إجمالي الوفورات",
      value: animatedValues.savedAmount,
      unit: "جنيه",
      icon: Award,
      color: "green",
      bgGradient: "from-green-500 to-emerald-600",
      progress: 45,
      subtitle: "وفرت هذا المبلغ من خلال العروض",
    },
  ]

  return (
    <div className="mb-6 sm:mb-8 space-y-6">
      {/* Discount Progress Card */}
      <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {isDiscountUnlocked ? (
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Unlock className="w-6 h-6 text-green-600" />
                </div>
              ) : (
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <Lock className="w-6 h-6 text-gray-400" />
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-900">بطاقات الخصم مقفلة</h3>
                <p className="text-sm text-gray-600">أنفق {remainingAmount} جنيه إضافي لفتح بطاقات الخصم</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-white/50">
              {Math.round(progressPercentage)}%
            </Badge>
          </div>

          <div className="space-y-2">
            <Progress value={progressPercentage} className="h-3 bg-white/50" />
            <div className="flex justify-between text-sm text-gray-600">
              <span>{targetValues.totalSpent} جنيه</span>
              <span>{requiredForDiscount} جنيه</span>
            </div>
          </div>

          {isDiscountUnlocked && (
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 text-green-700">
                <Gift className="w-5 h-5" />
                <span className="font-medium">تهانينا! تم فتح بطاقات الخصم</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white/90 backdrop-blur-sm border-0 shadow-lg"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${stat.bgGradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{stat.unit}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 text-right">{stat.title}</h3>

                  <div className="space-y-2">
                    <Progress value={stat.progress} className={`h-2 bg-gray-100`} />
                    <p className="text-xs text-gray-600 text-right leading-relaxed">{stat.subtitle}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
