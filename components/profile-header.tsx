"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Phone, Mail, MapPin, Calendar } from "lucide-react"

export default function ProfileHeader() {
  const [isEditing, setIsEditing] = useState(false)

  const userData = {
    name: "أحمد محمد علي",
    phone: "+20 123 456 7890",
    email: "ahmed.mohamed@email.com",
    address: "شارع النيل، المعادي، القاهرة",
    joinDate: "يناير 2024",
    membershipLevel: "عضو مميز",
    rating: 4.8,
    completedOrders: 24,
    loyaltyPoints: 2400,
  }

  return (
    <Card className="mb-6 sm:mb-8 bg-white/90 backdrop-blur-sm shadow-xl border-0 overflow-hidden">
      <div className="relative">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-cyan-500/20"></div>

        <CardContent className="relative p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
            {/* Avatar Section */}
            <div className="relative group">
              <Avatar className="w-24 h-24 sm:w-32 sm:h-32 ring-4 ring-white/50 shadow-2xl">
                <AvatarImage src="/placeholder.svg?height=128&width=128" />
                <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-2xl sm:text-3xl font-bold">
                  أم
                </AvatarFallback>
              </Avatar>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center lg:text-right space-y-4">
              <div className="space-y-2">
                <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-center lg:justify-start">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{userData.name}</h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-gray-600">
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <Phone className="w-4 h-4 text-emerald-600" />
                    <span>{userData.phone}</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <Mail className="w-4 h-4 text-emerald-600" />
                    <span>{userData.email}</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>عضو منذ {userData.joinDate}</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span className="truncate">{userData.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}
