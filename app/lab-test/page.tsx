"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const labTests = [
  {
    id: "1",
    name: "تحليل دم شامل",
    price: 120,
    description: "تحليل دم شامل مع تقرير مفصل.",
    image: "/placeholder.svg?height=200&width=200&text=تحليل+دم",
  },
  {
    id: "2",
    name: "تحليل سكر صائم",
    price: 80,
    description: "تحليل سكر صائم مع نتائج دقيقة.",
    image: "/placeholder.svg?height=200&width=200&text=تحليل+سكر",
  },
  {
    id: "3",
    name: "تحليل وظائف الكبد",
    price: 150,
    description: "تحليل لوظائف الكبد مع استشارة طبية.",
    image: "/placeholder.svg?height=200&width=200&text=تحليل+كبد",
  },
]


import { useState } from "react"

export default function LabTestPage() {
  const [selectedTest, setSelectedTest] = useState<any>(null)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
    notes: "",
  })
  const [success, setSuccess] = useState(false)

  const handleBook = (test: any) => {
    setSelectedTest(test)
    setStep(2)
  }

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    setSuccess(true)
    setStep(3)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 text-center">تحاليل طبية منزلية</h1>
        <p className="text-gray-600 text-lg mb-10 text-center">اختر التحليل المناسب واحجز زيارتك المنزلية بسهولة</p>
        {step === 1 && (
          <>
            <div className="mb-6 flex justify-end">
              <Button type="button" variant="ghost" onClick={() => window.history.back()}>
                رجوع للخلف
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {labTests.map((test) => (
                <Card key={test.id} className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6 flex flex-col items-center">
                    <img src={test.image} alt={test.name} className="w-32 h-32 object-cover mb-4 rounded-xl border" />
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{test.name}</h2>
                    <p className="text-gray-600 mb-4 text-center">{test.description}</p>
                    <div className="font-semibold text-emerald-600 mb-4">{test.price} ر.س</div>
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center" onClick={() => handleBook(test)}>
                      احجز الآن
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
        {step === 2 && selectedTest && (
          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">بيانات الحجز لـ {selectedTest.name}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">الاسم الكامل</label>
                <input name="name" required value={form.name} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium">رقم الجوال</label>
                <input name="phone" required value={form.phone} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium">العنوان</label>
                <input name="address" required value={form.address} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium">تاريخ الزيارة</label>
                <input name="date" type="date" required value={form.date} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium">ملاحظات إضافية (اختياري)</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
              </div>
              <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white mt-4">تأكيد الحجز</Button>
              <Button type="button" variant="outline" className="w-full mt-2" onClick={() => setStep(1)}>رجوع لاختيار التحليل</Button>
              <Button type="button" variant="ghost" className="w-full mt-2" onClick={() => window.history.back()}>رجوع للخلف</Button>
            </form>
          </div>
        )}
        {step === 3 && success && (
          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 mt-8 text-center">
            <h2 className="text-2xl font-bold text-emerald-700 mb-4">تم الحجز بنجاح!</h2>
            <p className="text-gray-700 mb-6">سيتم التواصل معك قريباً لتأكيد موعد التحليل المنزلي.</p>
            <div className="space-y-3">
              <Button 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" 
                onClick={() => { setStep(1); setForm({ name: "", phone: "", address: "", date: "", notes: "" }); setSelectedTest(null); setSuccess(false); }}
              >
                حجز تحليل آخر
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                className="w-full" 
                onClick={() => window.location.href = '/lab-requests'}
              >
                متابعة طلباتي
              </Button>
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full" 
                onClick={() => window.history.back()}
              >
                رجوع للخلف
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
