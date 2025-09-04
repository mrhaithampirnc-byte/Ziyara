"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Shield, ShoppingCart, User } from "lucide-react"
import Image from "next/image"

interface TopHeaderProps {
  activeSection?: string
  onSectionChange?: (section: string) => void
  cartItemsCount?: number
  onProfileClick?: () => void
}

export function TopHeader({ activeSection, onSectionChange, cartItemsCount = 0, onProfileClick }: TopHeaderProps) {
  const handleCartClick = () => {
    if (onSectionChange) {
      onSectionChange("cart")
    }
  }

  const handleSearchClick = () => {
    if (onSectionChange) {
      onSectionChange("search")
    }
  }

  const handleProfileClick = () => {
    if (onProfileClick) {
      onProfileClick()
    } else if (onSectionChange) {
      onSectionChange("profile")
    }
  }

  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto h-16 flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="زيارة" width={40} height={40} className="object-contain" />
            <h1 className="text-2xl font-bold text-emerald-700">زيارة</h1>
          </div>
          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="ابحث عن الأدوية والمنتجات..."
              className="pl-10 pr-4 rounded-full"
              onClick={handleSearchClick}
              readOnly
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={handleSearchClick}>
            <Search className="w-5 h-5" />
          </Button>

          <Button variant="ghost" size="icon" onClick={handleProfileClick} className="hover:bg-emerald-50">
            <User className="w-5 h-5" />
          </Button>

          <Button variant="ghost" size="icon" onClick={handleCartClick} className="relative">
            <ShoppingCart className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs p-0"
              >
                {cartItemsCount > 9 ? "9+" : cartItemsCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
