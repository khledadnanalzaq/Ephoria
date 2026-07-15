'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { getAppointments, updateAppointmentStatus, type Appointment } from '@/lib/appointments'
import { isLoggedIn, logout } from '@/lib/auth'

const tabs = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: '📊' },
  { id: 'appointments', label: 'الحجوزات', icon: '📋' },
  { id: 'content', label: 'المحتوى', icon: '✏️' },
]

export default function AdminPage() {
  const router = useRouter()
  const [checked, setChecked] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [filter, setFilter] = useState('الكل')

  useEffect(() => {
    if (!isLoggedIn()) {
      router.push('/ar/admin/login')
    } else {
      setChecked(true)
      setAppointments(getAppointments())
    }
  }, [router])

  const filteredAppointments = filter === 'الكل' ? appointments : appointments.filter((a) => a.status === filter)

  const handleConfirm = (id: string) => {
    setAppointments(updateAppointmentStatus(id, 'مؤكد'))
  }

  const handleCancel = (id: string) => {
    setAppointments(updateAppointmentStatus(id, 'ألغي'))
  }

  const stats = [
    { label: 'إجمالي الحجوزات', value: appointments.length.toString(), icon: '📋' },
    { label: 'قيد الانتظار', value: appointments.filter((a) => a.status === 'قيد الانتظار').length.toString(), icon: '⏳' },
    { label: 'مؤكدة اليوم', value: appointments.filter((a) => a.status === 'مؤكد').length.toString(), icon: '✅' },
    { label: 'مكتملة', value: appointments.filter((a) => a.status === 'تم').length.toString(), icon: '⭐' },
  ]

  const statusColors: Record<string, string> = {
    'مؤكد': 'bg-green-500/10 text-green-400',
    'تم': 'bg-blue-500/10 text-blue-400',
    'ألغي': 'bg-red-500/10 text-red-400',
    'قيد الانتظار': 'bg-yellow-500/10 text-yellow-400',
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex" dir="rtl">
      <aside className="w-64 bg-dark-card border-l border-dark-border p-6 hidden lg:flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <img src="/images/general/logo.png" alt="إيفوريا" className="h-10 w-auto" />
          <span className="text-lg font-bold text-primary-light">إيفوريا</span>
        </div>

        <nav className="space-y-2 flex-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary/20 to-primary-light/20 text-primary-light border border-primary/30'
                  : 'text-text-muted hover:text-white hover:bg-white/5'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="space-y-2">
          <a href="/ar" className="flex items-center gap-2 text-text-muted hover:text-primary-light transition-colors text-sm">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            العودة للموقع
          </a>
          <button onClick={() => { logout(); router.push('/ar/admin/login') }} className="flex items-center gap-2 text-text-muted hover:text-red-400 transition-colors text-sm w-full">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
            تسجيل الخروج
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-10 overflow-auto pb-20 lg:pb-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-2xl font-bold text-white">لوحة التحكم</h1>
              <p className="text-text-muted text-sm mt-1">مرحباً بعودتك! إليك ملخص النشاط</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-dark-card font-bold">أ</div>
          </div>

          {activeTab === 'dashboard' && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-dark-card border border-dark-border rounded-2xl p-6"
                  >
                    <div className="text-2xl mb-3">{stat.icon}</div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-text-muted text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">آخر الحجوزات</h2>
                {filteredAppointments.length === 0 ? (
                  <p className="text-text-muted text-center py-8">لا توجد حجوزات</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right">
                      <thead>
                        <tr className="text-text-muted text-sm border-b border-dark-border">
                          <th className="pb-3 font-medium">الاسم</th>
                          <th className="pb-3 font-medium">الجوال</th>
                          <th className="pb-3 font-medium">الخدمة</th>
                          <th className="pb-3 font-medium">التاريخ</th>
                          <th className="pb-3 font-medium">الحالة</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAppointments.slice(0, 5).map((appt) => (
                          <tr key={appt.id} className="border-b border-dark-border/50 text-sm">
                            <td className="py-4 text-white">{appt.name}</td>
                            <td className="py-4 text-text-muted">{appt.phone}</td>
                            <td className="py-4 text-text-muted">{appt.service}</td>
                            <td className="py-4 text-text-muted">{appt.date}</td>
                            <td className="py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[appt.status] || ''}`}>{appt.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'appointments' && (
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <h2 className="text-lg font-bold text-white">جميع الحجوزات</h2>
                <div className="flex gap-2 flex-wrap">
                  {['الكل', 'مؤكد', 'قيد الانتظار', 'تم', 'ألغي'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        filter === f ? 'bg-primary/20 text-primary-light border border-primary/30' : 'bg-dark-border text-text-muted hover:text-white'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {filteredAppointments.length === 0 ? (
                <p className="text-text-muted text-center py-12">لا توجد حجوزات في هذا التصنيف</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right">
                    <thead>
                      <tr className="text-text-muted text-sm border-b border-dark-border">
                        <th className="pb-3 font-medium">الاسم</th>
                        <th className="pb-3 font-medium">الجوال</th>
                        <th className="pb-3 font-medium">الخدمة</th>
                        <th className="pb-3 font-medium">التاريخ</th>
                        <th className="pb-3 font-medium">الحالة</th>
                        <th className="pb-3 font-medium">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAppointments.map((appt) => (
                        <tr key={appt.id} className="border-b border-dark-border/50 text-sm">
                          <td className="py-4 text-white">{appt.name}</td>
                          <td className="py-4 text-text-muted">{appt.phone}</td>
                          <td className="py-4 text-text-muted">{appt.service}</td>
                          <td className="py-4 text-text-muted">{appt.date}</td>
                          <td className="py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[appt.status] || ''}`}>{appt.status}</span>
                          </td>
                          <td className="py-4">
                            <div className="flex gap-2">
                              {appt.status === 'قيد الانتظار' && (
                                <button onClick={() => handleConfirm(appt.id)} className="px-3 py-1 rounded-lg text-xs bg-primary/20 text-primary-light hover:bg-primary/30 transition-colors">تأكيد</button>
                              )}
                              {appt.status !== 'ألغي' && appt.status !== 'تم' && (
                                <button onClick={() => handleCancel(appt.id)} className="px-3 py-1 rounded-lg text-xs bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">إلغاء</button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'content' && (
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'الخدمات', count: '٣ خدمات', desc: 'إدارة خدمات البشرة، الجلدية، الليزر' },
                { title: 'قبل وبعد', count: '٣ حالات', desc: 'إدارة حالات قبل وبعد' },
                { title: 'التقييمات', count: '٣ تقييمات', desc: 'إدارة آراء العملاء' },
                { title: 'فريق العمل', count: '—', desc: 'إدارة الأطباء والفريق' },
              ].map((section, i) => (
                <div key={i} className="bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-primary/30 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-bold">{section.title}</h3>
                    <span className="text-xs text-primary-light bg-primary/10 px-2 py-1 rounded-full">{section.count}</span>
                  </div>
                  <p className="text-text-muted text-sm">{section.desc}</p>
                  <button className="mt-4 text-primary-light text-sm hover:underline">تعديل ←</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-dark-card border-t border-dark-border lg:hidden z-50">
        <div className="flex justify-around py-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 text-xs ${activeTab === tab.id ? 'text-primary-light' : 'text-text-muted'}`}
            >
              <span className="text-lg">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
