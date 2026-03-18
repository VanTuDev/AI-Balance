'use client'

import { useState } from 'react'
import { useAppState } from '@/hooks/useAppState'
import { Navbar } from '@/components/ui/Navbar'
import type { TabKey } from '@/components/ui/Navbar'
import { HomePage } from '@/components/HomePage'
import { QuizPage } from '@/components/quiz/QuizPage'
import { ChatPage } from '@/components/chat/ChatPage'
import { TodoPage } from '@/components/todo/TodoPage'
import { DashboardPage } from '@/components/dashboard/DashboardPage'

export function AppShell() {
  const [activeTab, setActiveTab] = useState<TabKey>('home')

  const { state, finishQuiz, resetQuiz, addTodo, toggleTodo, resetTodos, addMessage, clearChat } = useAppState()

  const navigate = (tab: TabKey) => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage state={state} onNavigate={navigate} onResetQuiz={resetQuiz} />
      case 'quiz':
        return <QuizPage state={state} onFinish={finishQuiz} onReset={resetQuiz} onNavigate={navigate} />
      case 'chat':
        return <ChatPage state={state} onAddMessage={addMessage} onClearChat={clearChat} />
      case 'todo':
        return (
          <TodoPage
            state={state}
            onAdd={addTodo}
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
      <Navbar activeTab={activeTab} onTabChange={navigate} />
      <main className="max-w-3xl mx-auto px-4 py-6">{renderPage()}</main>
    </div>
  )
}

