// ============================================================
// types/index.ts
// Định nghĩa tất cả các kiểu dữ liệu dùng trong toàn bộ app.
// Tập trung ở đây để dễ bảo trì và tránh trùng lặp.
// ============================================================

/** Câu trả lời của 1 câu quiz */
export type QuizAnswer = 'yes' | 'no' | null

/** Cấp độ phụ thuộc AI của người dùng */
export type UserLevel = 'unknown' | 'heavy' | 'moderate' | 'active'

/** 1 nhiệm vụ trong danh sách Todo */
export interface Todo {
  id: number
  text: string
  /** Nhóm phân loại để hiển thị màu tag */
  tag: 'exercise' | 'study' | 'social' | 'creative'
  done: boolean
}

/** 1 tin nhắn trong lịch sử chat */
export interface ChatMessage {
  role: 'user' | 'bot'
  content: string
}

/** Toàn bộ trạng thái ứng dụng — lưu vào localStorage */
export interface AppState {
  quizDone: boolean
  quizScore: number
  /** Mảng 10 phần tử, mỗi phần tử là 'yes' | 'no' | null */
  answers: QuizAnswer[]
  todos: Todo[]
  chatHistory: ChatMessage[]
  level: UserLevel
}

/** Thông tin hiển thị ứng với từng cấp độ */
export interface LevelInfo {
  cls: 'healthy' | 'warning' | 'danger'
  icon: string
  label: string
  title: string
  color: string
}
