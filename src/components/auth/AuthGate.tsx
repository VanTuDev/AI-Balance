/* eslint-disable react/no-unescaped-entities */
'use client'

import { useEffect, useMemo, useState } from 'react'
import { clsx } from 'clsx'
import { Button, Card } from '@/components/ui'
import { StressTipsPage } from '@/components/tips/StressTipsPage'
import { AppShell } from '@/components/AppShell'

type AuthMode = 'login' | 'register'

type AuthUser = {
  name: string
  email: string
}

const AUTH_KEY = 'ai_balance_auth_v1'
const STAGE_KEY = 'ai_balance_stage_v1'

type Stage = 'tips' | 'app'

function safeJsonParse<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function AuthGate() {
  const [mounted, setMounted] = useState(false)
  const [mode, setMode] = useState<AuthMode>('login')
  const [user, setUser] = useState<AuthUser | null>(null)
  const [stage, setStage] = useState<Stage>('tips')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    setMounted(true)
    const saved = safeJsonParse<AuthUser>(typeof window !== 'undefined' ? localStorage.getItem(AUTH_KEY) : null)
    if (saved?.email) setUser(saved)

    const savedStage = safeJsonParse<{ stage?: Stage }>(
      typeof window !== 'undefined' ? localStorage.getItem(STAGE_KEY) : null
    )
    if (savedStage?.stage === 'app') setStage('app')
  }, [])

  const canSubmit = useMemo(() => {
    if (!mounted) return false
    if (mode === 'register') return Boolean(name.trim() && email.trim() && password.trim())
    return Boolean(email.trim() && password.trim())
  }, [email, mounted, mode, name, password])

  const submit = () => {
    const normalizedEmail = email.trim()
    const normalizedName = (mode === 'register' ? name : normalizedEmail.split('@')[0] || 'Bạn').trim()
    const nextUser: AuthUser = { name: normalizedName, email: normalizedEmail }
    localStorage.setItem(AUTH_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_KEY)
    localStorage.removeItem(STAGE_KEY)
    setUser(null)
    setPassword('')
    setStage('tips')
  }

  if (!mounted) return null

  if (user) {
    if (stage === 'app') return <AppShell />
    return (
      <StressTipsPage
        user={user}
        onLogout={logout}
        onContinue={() => {
          localStorage.setItem(STAGE_KEY, JSON.stringify({ stage: 'app' }))
          setStage('app')
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-teal-700">AI Balance</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
            Đăng nhập để vào ngay
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Đây là giao diện mock. Không cần backend, bấm là vào.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="flex gap-2 mb-3">
            <button
              className={clsx(
                'flex-1 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors',
                mode === 'login'
                  ? 'bg-white border-gray-200 text-gray-900'
                  : 'bg-gray-50 border-gray-100 text-gray-500 hover:text-gray-800'
              )}
              onClick={() => setMode('login')}
            >
              Đăng nhập
            </button>
            <button
              className={clsx(
                'flex-1 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors',
                mode === 'register'
                  ? 'bg-white border-gray-200 text-gray-900'
                  : 'bg-gray-50 border-gray-100 text-gray-500 hover:text-gray-800'
              )}
              onClick={() => setMode('register')}
            >
              Đăng ký
            </button>
          </div>

          <Card className="p-6">
            {mode === 'register' && (
              <div className="mb-3">
                <label className="block text-xs font-semibold text-gray-500 mb-1">Họ tên</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-teal-400"
                />
              </div>
            )}

            <div className="mb-3">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@fpt.edu.vn"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-teal-400"
              />
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-teal-400"
              />
              <p className="text-[11px] text-gray-400 mt-2">
                Mock thôi: mật khẩu không được gửi đi đâu.
              </p>
            </div>

            <Button
              variant="primary"
              className="w-full"
              disabled={!canSubmit}
              onClick={submit}
            >
              {mode === 'login' ? 'Vào ngay →' : 'Tạo tài khoản & vào ngay →'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}

