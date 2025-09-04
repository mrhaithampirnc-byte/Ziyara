"use client"

import { useState } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, X, Plus, Minus, Trash2 } from "lucide-react"
import Link from "next/link"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

// Mock data for cart items
const mockCartItems: CartItem[] = [
  {
    id: "1",
    name: "باراسيتامول 500 مجم",
    price: 15,
    quantity: 2,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: "2",
    name: "أموكسيسيلين 250 مجم",
    price: 35,
    quantity: 1,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: "3",
    name: "فيتامين د3 1000 وحدة",
    price: 45,
    quantity: 1,
    image: "/placeholder.svg?height=50&width=50",
  },
]


interface CartOverlayProps {
  isOpen: boolean
  onClose: () => void
  cartItems: CartItem[]
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemoveItem: (id: string) => void
  onClearCart: () => void
}


export function CartOverlay({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartOverlayProps) {
  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }
  const subtotal = calculateSubtotal()
  const deliveryFee = 0 // Free delivery for now
  const total = subtotal + deliveryFee

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="flex flex-col w-full sm:max-w-md">
        <SheetHeader className="flex flex-row items-center justify-between pr-6">
          <SheetTitle className="text-xl font-bold text-emerald-700 flex items-center gap-2">
            <ShoppingCart className="w-6 h-6" />
            سلة التسوق ({cartItems.length})
          </SheetTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500 py-8">سلة التسوق فارغة.</div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-b-0 last:pb-0">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md border"
                />
                <div className="flex-1 space-y-1">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.price} ج.م</p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-transparent"
                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="font-medium">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-transparent"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="font-semibold text-emerald-600">{item.price * item.quantity} ج.م</span>
                  <Button variant="ghost" size="icon" onClick={() => onRemoveItem(item.id)}>
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="p-4 border-t space-y-3">
            <div className="flex justify-between text-gray-700">
              <span>المجموع الفرعي:</span>
              <span>{subtotal} ج.م</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>رسوم التوصيل بالجنيه:</span>
              <span className="text-green-600">مجاني</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg text-gray-900">
              <span>المجموع الكلي:</span>
              <span>{total} ج.م</span>
            </div>
            <Link href="/checkout" passHref>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={onClose}>
                إتمام الطلب
              </Button>
            </Link>
            <Button variant="outline" className="w-full bg-transparent" onClick={onClose}>
              متابعة التسوق
            </Button>
            <Button variant="ghost" className="w-full text-red-600" onClick={onClearCart}>
              حذف كل المنتجات
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
