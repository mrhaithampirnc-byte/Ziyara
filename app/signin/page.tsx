"use client"

import type React from "react"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, User, Lock, Heart, Stethoscope } from "lucide-react"
import EnhancedFloatingMedicalIcons from "@/components/enhanced-floating-medical-icons"
import { apiFetch, getApiBaseUrl } from "@/lib/api"
import { setClientSession } from "@/lib/session"
import Image from "next/image"

export default function SignInPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [emailOrPhone, setEmailOrPhone] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const DEFAULT_USER = {
    email: "admin@ziyara.com",
    phone: "01234567890",
    password: "ziyara123",
  }

  const getSafeRedirect = () => {
    const redirect = searchParams.get("redirect")
    if (!redirect) return "/home"

    try {
      const decoded = decodeURIComponent(redirect)
      if (decoded.startsWith("/")) {
        return decoded
      }
    } catch (e) {
      console.warn("Invalid redirect param:", e)
    }
    return "/home"
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const apiBase = getApiBaseUrl()

    if (!apiBase) {
      if (
        (emailOrPhone === DEFAULT_USER.email || emailOrPhone === DEFAULT_USER.phone) &&
        password === DEFAULT_USER.password
      ) {
        setClientSession()
        router.replace(getSafeRedirect())
      } else {
        setError("بيانات الدخول غير صحيحة. جرب: admin@ziyara.com أو 01234567890 وكلمة المرور: ziyara123")
      }
      return
    }

    try {
      const payload: any = { password }
      if (emailOrPhone.includes("@")) {
        payload.email = emailOrPhone
      } else {
        payload.phone = emailOrPhone
      }

      await apiFetch("/auth/login", {
        method: "POST",
        body: payload,
      })

      setClientSession()
      router.replace(getSafeRedirect())
    } catch (err: any) {
      const message = err?.message || "فشل تسجيل الدخول. تأكد من البيانات وحاول مجدداً"
      setError(message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 relative overflow-hidden">
      <EnhancedFloatingMedicalIcons />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-emerald-400/30 to-teal-400/20 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-tr from-cyan-400/25 to-emerald-400/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-emerald-200/10 to-teal-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 lg:p-8">
        <Card className="w-full max-w-md lg:max-w-lg card-enhanced">
          <CardHeader className="text-center space-y-6 pb-8 px-8 pt-8">
            <div className="relative">
              <div className="w-40 h-40 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-xl"></div>
                <Image
                  src="/images/ziyara-main-logo.png"
                  alt="زيارة - منصة الرعاية الصحية"
                  width={160}
                  height={160}
                  className="object-contain w-full h-full relative z-10"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2">
                <Heart className="w-5 h-5 text-emerald-500" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  زيارة
                </h1>
                <Stethoscope className="w-5 h-5 text-emerald-500" />
              </div>
              <p className="text-emerald-600 font-semibold">منصة الرعاية الصحية الذكية</p>
            </div>

            <CardTitle className="text-2xl font-bold text-gray-800">مرحباً بعودتك</CardTitle>
            <CardDescription className="text-gray-600 text-base px-4">
              سجل دخولك للوصول إلى حسابك والاستمتاع بخدماتنا المتميزة
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6 px-8 pb-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-3">
                <Label htmlFor="emailOrPhone" className="form-label">
                  البريد الإلكتروني أو رقم الهاتف
                </Label>
                <div className="relative">
                  <Input
                    id="emailOrPhone"
                    placeholder="example@email.com أو 01234567890"
                    className="form-input pr-12"
                    required
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                  />
                  <User className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary" />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="password" className="form-label">
                  كلمة المرور
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="form-input pr-12"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <Link
                  href="/forgot-password"
                  className="text-sm text-primary hover:text-primary/80 font-semibold hover:underline transition-all duration-200"
                >
                  نسيت كلمة المرور؟
                </Link>
              </div>

              {error && (
                <div className="text-destructive text-sm font-medium text-center bg-destructive/10 p-4 rounded-xl border border-destructive/20">
                  {error}
                </div>
              )}

              <Button type="submit" className="btn-primary">
                <span>تسجيل الدخول</span>
                <ArrowRight className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground pt-6 border-t border-border">
              ليس لديك حساب؟{" "}
              <Link
                href="/signup"
                className="text-primary hover:text-primary/80 font-semibold hover:underline transition-colors duration-200"
              >
                إنشاء حساب جديد
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
