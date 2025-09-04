"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, Calendar, MapPin, Phone, User, Clock, Edit, Trash2, CheckCircle, XCircle, AlertTriangle, FlaskConical } from "lucide-react"

// Mock data for lab test requests
const mockLabRequests = [
  {
    id: "LT-001",
    patientName: "أحمد محمد",
    phone: "0501234567",
    address: "شارع الملك فهد، حي النرجس، الرياض",
    date: "2024-01-20",
    time: "09:00",
    status: "pending",
    tests: ["تحليل الدم الشامل", "تحليل السكر", "تحليل الكوليسترول"],
    notes: "مطلوب تحليل دم شامل للمريض",
    createdAt: "2024-01-15",
  },
  {
    id: "LT-002",
    patientName: "فاطمة أحمد",
    phone: "0509876543",
    address: "شارع التحلية، حي السليمانية، جدة",
    date: "2024-01-18",
    time: "10:30",
    status: "confirmed",
    tests: ["تحليل البول", "تحليل البراز"],
    notes: "مطلوب تحليل بول وبراز للطفل",
    createdAt: "2024-01-14",
  },
  {
    id: "LT-003",
    patientName: "علي محمد",
    phone: "0505555555",
    address: "شارع العليا، حي الشاطئ، الدمام",
    date: "2024-01-16",
    time: "08:00",
    status: "completed",
    tests: ["تحليل الدم الشامل", "تحليل وظائف الكبد", "تحليل وظائف الكلى"],
    notes: "مطلوب تحليل شامل للمريض",
    createdAt: "2024-01-13",
  },
  {
    id: "LT-004",
    patientName: "خالد سعد",
    phone: "0501111111",
    address: "شارع الملك عبدالله، حي الربيع، المدينة",
    date: "2024-01-25",
    time: "11:00",
    status: "cancelled",
    tests: ["تحليل السكر", "تحليل الهيموجلوبين"],
    notes: "مطلوب تحليل سكر وهيموجلوبين",
    createdAt: "2024-01-12",
  },
]

export default function LabRequestsPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<any>(null)
  const [editForm, setEditForm] = useState({
    date: "",
    time: "",
    notes: "",
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "قيد الانتظار"
      case "confirmed":
        return "مؤكد"
      case "completed":
        return "مكتمل"
      case "cancelled":
        return "ملغي"
      default:
        return "غير محدد"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "cancelled":
        return <XCircle className="w-4 h-4" />
      default:
        return <AlertTriangle className="w-4 h-4" />
    }
  }

  const filteredRequests = () => {
    if (activeTab === "all") return mockLabRequests
    return mockLabRequests.filter(request => request.status === activeTab)
  }

  const handleEdit = (request: any) => {
    setSelectedRequest(request)
    setEditForm({
      date: request.date,
      time: request.time,
      notes: request.notes,
    })
    setShowEditModal(true)
  }

  const handleDelete = (request: any) => {
    setSelectedRequest(request)
    setShowDeleteModal(true)
  }

  const confirmEdit = () => {
    // Here you would typically update the request via API
    console.log("Editing lab request:", selectedRequest.id, editForm)
    setShowEditModal(false)
    setSelectedRequest(null)
  }

  const confirmDelete = () => {
    // Here you would typically delete the request via API
    console.log("Deleting lab request:", selectedRequest.id)
    setShowDeleteModal(false)
    setSelectedRequest(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">طلبات التحليل المنزلي</h1>
            <p className="text-gray-600 text-lg mt-2">تابع وإدارة طلبات التحليل المنزلي</p>
          </div>
          <Button
            variant="ghost"
            onClick={() => window.history.back()}
            className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
          >
            <ArrowRight className="w-4 h-4 ml-2" />
            العودة
          </Button>
        </div>

        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-6 bg-gray-100 p-1 rounded-xl">
                <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 rounded-lg">
                  جميع الطلبات
                </TabsTrigger>
                <TabsTrigger value="pending" className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 rounded-lg">
                  قيد الانتظار
                </TabsTrigger>
                <TabsTrigger value="confirmed" className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 rounded-lg">
                  مؤكد
                </TabsTrigger>
                <TabsTrigger value="completed" className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 rounded-lg">
                  مكتمل
                </TabsTrigger>
                <TabsTrigger value="cancelled" className="data-[state=active]:bg-white data-[state=active]:text-emerald-600 rounded-lg">
                  ملغي
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="space-y-4">
                {filteredRequests().map((request) => (
                  <Card key={request.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="font-semibold text-lg">طلب #{request.id}</h3>
                            <Badge className={`${getStatusColor(request.status)} border-0`}>
                              <div className="flex items-center gap-1">
                                {getStatusIcon(request.status)}
                                {getStatusText(request.status)}
                              </div>
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <User className="w-4 h-4" />
                                <span>المريض: {request.patientName}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Phone className="w-4 h-4" />
                                <span>{request.phone}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin className="w-4 h-4" />
                                <span className="truncate">{request.address}</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(request.date).toLocaleDateString("ar-EG")}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Clock className="w-4 h-4" />
                                <span>{request.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <FlaskConical className="w-4 h-4" />
                                <span>{request.tests.length} تحليل</span>
                              </div>
                            </div>
                          </div>

                          {/* Tests List */}
                          <div className="mb-4">
                            <h4 className="font-medium text-gray-900 mb-2">التحاليل المطلوبة:</h4>
                            <div className="flex flex-wrap gap-2">
                              {request.tests.map((test, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {test}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {request.notes && (
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <p className="text-sm text-gray-700">{request.notes}</p>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2">
                          {(request.status === "pending" || request.status === "confirmed") && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(request)}
                              className="text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                            >
                              <Edit className="w-4 h-4 ml-1" />
                              تعديل
                            </Button>
                          )}
                          {request.status === "pending" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(request)}
                              className="text-red-600 border-red-200 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4 ml-1" />
                              إلغاء
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {filteredRequests().length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FlaskConical className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد طلبات</h3>
                    <p className="text-sm text-gray-600">لم يتم العثور على طلبات تحليل في هذه الفئة</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Edit Modal */}
      {showEditModal && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">تعديل الطلب #{selectedRequest.id}</h3>
            <div className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">تاريخ التحليل</label>
                <input
                  type="date"
                  value={editForm.date}
                  onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">وقت التحليل</label>
                <input
                  type="time"
                  value={editForm.time}
                  onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">ملاحظات</label>
                <textarea
                  value={editForm.notes}
                  onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowEditModal(false)}
                className="flex-1"
              >
                إلغاء
              </Button>
              <Button
                onClick={confirmEdit}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
              >
                حفظ التعديلات
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedRequest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">تأكيد الإلغاء</h3>
            <p className="text-sm text-gray-600 mb-4">
              هل تريد إلغاء الطلب #{selectedRequest.id}؟
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowDeleteModal(false)}
                className="flex-1"
              >
                إلغاء
              </Button>
              <Button
                onClick={confirmDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              >
                تأكيد الإلغاء
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
