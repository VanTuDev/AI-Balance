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

import { useState } from 'react'
import { useAppState } from '@/hooks/useAppState'
import { Navbar } from '@/components/ui/Navbar'
import type { TabKey } from '@/components/ui/Navbar'
import { HomePage }      from '@/components/HomePage'
import { QuizPage }      from '@/components/quiz/QuizPage'
import { ChatPage }      from '@/components/chat/ChatPage'
import { TodoPage }      from '@/components/todo/TodoPage'
import { DashboardPage } from '@/components/dashboard/DashboardPage'

export default function App() {
  // Tab hiện tại — state local vì không cần persist
  const [activeTab, setActiveTab] = useState<TabKey>('home')

  // Toàn bộ app state + actions từ custom hook
  const {
    state,
    setAnswer, finishQuiz, resetQuiz,
    toggleTodo, resetTodos,
    addMessage, clearChat,
  } = useAppState()

  // Hàm điều hướng — đổi tab và scroll lên đầu trang
  const navigate = (tab: TabKey) => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Render trang tương ứng với tab đang active
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomePage
            state={state}
            onNavigate={navigate}
            onResetQuiz={resetQuiz}
          />
        )
      case 'quiz':
        return (
          <QuizPage
            state={state}
            onFinish={finishQuiz}
            onReset={resetQuiz}
            onNavigate={navigate}
          />
        )
      case 'chat':
        return (
          <ChatPage
            state={state}
            onAddMessage={addMessage}
            onClearChat={clearChat}
          />
        )
      case 'todo':
        return (
          <TodoPage
            state={state}
            onToggle={toggleTodo}
            onReset={resetTodos}
            onNavigate={navigate}
          />
        )
      case 'dashboard':
        return <DashboardPage state={state} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Thanh điều hướng cố định trên cùng */}
      <Navbar activeTab={activeTab} onTabChange={navigate} />

      {/* Nội dung trang — giới hạn width và có padding */}
      <main className="max-w-3xl mx-auto px-4 py-6">
        {renderPage()}
      </main>
    </div>
  )
}
