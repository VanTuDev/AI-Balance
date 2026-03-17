// ============================================================
// lib/storage.ts
// Các hàm tiện ích để đọc/ghi AppState vào localStorage.
// Tách ra đây để mọi component dùng chung 1 key và 1 cấu trúc,
// tránh viết JSON.parse/stringify lặp đi lặp lại ở nhiều chỗ.
// ============================================================

import type { AppState, QuizAnswer, UserLevel } from '@/types'
import { DEFAULT_TODOS } from './constants'

/** Key duy nhất dùng để lưu trong localStorage */
const STORAGE_KEY = 'ai_balance_v1'

/** Trạng thái mặc định khi người dùng lần đầu vào app */
export function getDefaultState(): AppState {
  return {
    quizDone:    false,
    quizScore:   0,
    answers:     new Array(10).fill(null) as QuizAnswer[],
    todos:       JSON.parse(JSON.stringify(DEFAULT_TODOS)), // deep clone
    chatHistory: [],
    level:       'unknown',
  }
}

/** Đọc AppState từ localStorage. Nếu chưa có → trả về state mặc định */
export function loadState(): AppState {
  if (typeof window === 'undefined') return getDefaultState() // SSR guard
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AppState) : getDefaultState()
  } catch {
    // Nếu dữ liệu bị lỗi/corrupt → reset về mặc định
    return getDefaultState()
  }
}

/** Ghi AppState vào localStorage */
export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

/** Xoá toàn bộ dữ liệu — dùng khi reset app */
export function clearState(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}

/**
 * Tính cấp độ người dùng dựa trên kết quả quiz và todos.
 * Logic:
 *  - Chưa làm quiz → 'unknown'
 *  - Đã làm hết todos → 'active' (thưởng thành tích)
 *  - Score > 5 → 'heavy' (lạm dụng AI)
 *  - Score <= 5 → 'moderate' (dùng vừa phải)
 */
export function computeLevel(state: AppState): UserLevel {
  if (!state.quizDone) return 'unknown'
  if (state.todos.every((t) => t.done)) return 'active'
  return state.quizScore > 5 ? 'heavy' : 'moderate'
}
