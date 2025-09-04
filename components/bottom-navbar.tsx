"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Home, Search, ShoppingCart, User, HeartPulse } from "lucide-react"
import Image from "next/image"

interface BottomNavbarProps {
  activeSection: string
  onSectionChange: (section: string) => void
  cartItemsCount?: number
}

export function BottomNavbar({ activeSection, onSectionChange, cartItemsCount = 0 }: BottomNavbarProps) {
  const navItems = [
    {
      id: "home",
      label: "الرئيسية",
      icon: Home,
    },
    {
      id: "search",
      label: "البحث",
      icon: Search,
    },
    {
      id: "nurse",
      label: "ممرض",
      icon: HeartPulse, // أيقونة طبية مناسبة
    },
    {
      id: "cart",
      label: "السلة",
      icon: ShoppingCart,
      badge: cartItemsCount,
    },
    {
      id: "profile",
      label: "الملف",
      icon: User,
    },
  ]

  return (
  <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-40 xl:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            size="sm"
            onClick={() => onSectionChange(item.id)}
            className={`flex flex-col items-center gap-1 h-auto py-2 px-3 relative ${
              activeSection === item.id ? "text-emerald-600" : "text-gray-600 hover:text-emerald-600"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{item.label}</span>
            {item.badge && item.badge > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs p-0"
              >
                {item.badge > 9 ? "9+" : item.badge}
              </Badge>
            )}
          </Button>
        ))}
      </div>
    </nav>
  )
}
