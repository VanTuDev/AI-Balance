// ============================================================
// app/page.tsx
// Entry point của ứng dụng — component gốc.
// Chịu trách nhiệm:
//   1. Quản lý tab hiện tại (navigation state)
//   2. Lấy AppState từ useAppState hook
//   3. Render đúng trang dựa trên tab đang chọn
// Không chứa logic nghiệp vụ — chỉ kết nối các mảnh lại.
// ============================================================

'use client'

import { AuthGate } from '@/components/auth/AuthGate'

export default function App() {
  return <AuthGate />
}
