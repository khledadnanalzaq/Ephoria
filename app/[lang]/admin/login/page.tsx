'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { login } from '@/lib/auth'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (login(username, password)) {
      router.push('/ar/admin')
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة')
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img src="/images/general/logo.png" alt="إيفوريا" className="h-14 w-auto mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white">تسجيل دخول الأدمن</h1>
          <p className="text-text-muted text-sm mt-1">عيادات إيفوريا - لوحة التحكم</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-dark-card border border-dark-border rounded-2xl p-8 space-y-5">
          <div>
            <label className="block text-white font-medium mb-2">اسم المستخدم</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0f0f0f] border border-dark-border text-white placeholder-text-muted focus:outline-none focus:border-primary-light transition-colors"
              placeholder="admin"
            />
          </div>

          <div>
            <label className="block text-white font-medium mb-2">كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0f0f0f] border border-dark-border text-white placeholder-text-muted focus:outline-none focus:border-primary-light transition-colors"
              placeholder="••••••"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-primary-light text-dark-card font-bold text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
          >
            تسجيل الدخول
          </button>
        </form>

        <p className="text-text-muted text-xs text-center mt-6">
          بيانات الدخول: admin / admin123
        </p>
      </div>
    </div>
  )
}
