// ============================================================
// hooks/useAppState.ts
// Custom hook trung tâm — quản lý toàn bộ AppState.
// Mọi component đều gọi hook này thay vì tự đọc localStorage,
// giúp đồng bộ state giữa các tab/component tự động.
// ============================================================

import { useState, useEffect, useCallback } from 'react'
import type { AppState, QuizAnswer, ChatMessage, Todo } from '@/types'
import { getDefaultState, loadState, saveState, computeLevel } from '@/lib/storage'
import { DEFAULT_TODOS, QUIZ_QUESTIONS } from '@/lib/constants'

export function useAppState() {
  // Tránh hydration mismatch: render đầu luôn dùng default, rồi mới load localStorage sau khi mount.
  const [state, setState] = useState<AppState>(() => getDefaultState())
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setState(loadState())
    setHydrated(true)
  }, [])

  // Chỉ lưu sau khi đã hydrate xong để không ghi đè localStorage bằng default của SSR.
  useEffect(() => {
    if (!hydrated) return
    saveState(state)
  }, [state, hydrated])

  // ---------- Quiz actions ----------

  /** Lưu câu trả lời cho 1 câu quiz */
  const setAnswer = useCallback((index: number, answer: QuizAnswer) => {
    setState((prev) => {
      const answers = [...prev.answers]
      answers[index] = answer
      return { ...prev, answers }
    })
  }, [])

  /** Hoàn thành quiz: tính điểm và lưu kết quả */
  const finishQuiz = useCallback((answers: QuizAnswer[]) => {
    // Tính điểm: câu "AI question" → yes = +1 điểm; câu ngược → no = +1 điểm
    let score = 0
    answers.forEach((ans, i) => {
      const q = QUIZ_QUESTIONS[i]
      if (q.isAiQuestion && ans === 'yes') score++
      if (!q.isAiQuestion && ans === 'no') score++
    })

    setState((prev) => {
      const next: AppState = { ...prev, quizDone: true, quizScore: score, answers }
      next.level = computeLevel(next)
      return next
    })
  }, [])

  /** Reset quiz để làm lại */
  const resetQuiz = useCallback(() => {
    setState((prev) => {
      const next: AppState = {
        ...prev,
        quizDone:  false,
        quizScore: 0,
        answers:   new Array(10).fill(null) as QuizAnswer[],
        level:     'unknown',
      }
      return next
    })
  }, [])

  // ---------- Todo actions ----------

  /** Thêm 1 todo mới (persist qua localStorage) */
  const addTodo = useCallback((text: string, tag: Todo['tag']) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setState((prev) => {
      const nextId = prev.todos.reduce((max, t) => Math.max(max, t.id), 0) + 1
      const todos: Todo[] = [
        ...prev.todos,
        { id: nextId, text: trimmed, tag, done: false },
      ]
      const next = { ...prev, todos }
      next.level = computeLevel(next)
      return next
    })
  }, [])

  /** Toggle trạng thái done của 1 todo item */
  const toggleTodo = useCallback((id: number) => {
    setState((prev) => {
      const todos = prev.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
      const next = { ...prev, todos }
      next.level = computeLevel(next)
      return next
    })
  }, [])

  /** Reset tất cả todos về chưa làm */
  const resetTodos = useCallback(() => {
    setState((prev) => {
      const todos = prev.todos.map((t) => ({ ...t, done: false }))
      const next = { ...prev, todos }
      next.level = computeLevel(next)
      return next
    })
  }, [])

  // ---------- Chat actions ----------

  /** Thêm tin nhắn vào lịch sử chat */
  const addMessage = useCallback((msg: ChatMessage) => {
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, msg],
    }))
  }, [])

  /** Xoá toàn bộ lịch sử chat */
  const clearChat = useCallback(() => {
    setState((prev) => ({ ...prev, chatHistory: [] }))
  }, [])

  // ---------- Global reset ----------

  /** Reset toàn bộ app về trạng thái ban đầu */
  const resetAll = useCallback(() => {
    setState({
      quizDone:    false,
      quizScore:   0,
      answers:     new Array(10).fill(null) as QuizAnswer[],
      todos:       JSON.parse(JSON.stringify(DEFAULT_TODOS)),
      chatHistory: [],
      level:       'unknown',
    })
  }, [])

  return {
    state,
    // Quiz
    setAnswer,
    finishQuiz,
    resetQuiz,
    // Todo
    addTodo,
    toggleTodo,
    resetTodos,
    // Chat
    addMessage,
    clearChat,
    // Global
    resetAll,
  }
}
