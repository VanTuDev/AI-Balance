// ============================================================
// components/chat/ChatPage.tsx
// Trang chat tư vấn lộ trình rèn luyện.
// Gọi Anthropic API trực tiếp từ client (không cần BE/API route).
// Lịch sử chat lưu vào localStorage thông qua hook.
// ============================================================

'use client'

import { useState, useRef, useEffect } from 'react'
import type { AppState, ChatMessage } from '@/types'
import { Card, CardTitle, Button } from '../ui'

interface ChatPageProps {
  state: AppState
  onAddMessage: (msg: ChatMessage) => void
  onClearChat: () => void
}

/** Các gợi ý câu hỏi nhanh */
const QUICK_ASKS = [
  'Lộ trình học lập trình không dùng AI?',
  'Bài tập thể dục mỗi ngày cho sinh viên?',
  'Cách xây dựng thói quen đọc sách?',
]

export function ChatPage({ state, onAddMessage, onClearChat }: ChatPageProps) {
  const [input,   setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll xuống tin nhắn mới nhất
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [state.chatHistory, loading])

  /** Gửi tin nhắn lên Groq (thông qua API route server-side) */
  const send = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    // Thêm tin nhắn người dùng vào state ngay lập tức (optimistic)
    onAddMessage({ role: 'user', content: trimmed })
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // Chỉ gửi 10 tin nhắn gần nhất để tránh vượt context window
          history: [
            ...state.chatHistory.slice(-10),
            { role: 'user', content: trimmed },
          ].map((m) => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.content,
          })),
        }),
      })

      const data = await response.json()
      const reply = data?.text?.trim() || 'Xin lỗi, tôi chưa thể trả lời lúc này. Thử lại nhé!'
      onAddMessage({ role: 'bot', content: reply })
    } catch {
      // Bắt lỗi mạng hoặc API timeout
      onAddMessage({ role: 'bot', content: 'Kết nối tạm thời bị gián đoạn. Hãy thử lại sau nhé!' })
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Enter gửi, Shift+Enter xuống dòng
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  return (
    <Card padding={false}>
      {/* Header */}
      <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
        <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
        <span className="text-sm font-medium text-gray-800">Trợ lý lộ trình rèn luyện</span>
        <span className="text-xs text-gray-400 ml-auto">Tư vấn kỹ năng & sức khoẻ</span>
      </div>

      {/* Vùng tin nhắn */}
      <div className="h-80 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
        {state.chatHistory.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-8 leading-relaxed">
            Xin chào! Hãy hỏi tôi về lộ trình học tập, bài tập thể chất,
            <br />hoặc các thói quen giúp bạn giảm phụ thuộc AI.
          </p>
        ) : (
          state.chatHistory.map((msg, i) => (
            <ChatBubble key={i} message={msg} />
          ))
        )}

        {/* Typing indicator khi đang chờ API */}
        {loading && (
          <div className="flex items-start gap-2">
            <Avatar role="bot" />
            <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-4">
        <div className="flex gap-2">
          <input
            className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-teal-400 bg-white text-gray-800 placeholder-gray-400"
            placeholder="Hỏi về lộ trình học tập, thể dục, thói quen..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <Button variant="primary" onClick={() => send(input)} disabled={loading || !input.trim()}>
            Gửi
          </Button>
        </div>

        {/* Quick ask buttons */}
        <div className="flex gap-2 mt-2 flex-wrap">
          {QUICK_ASKS.map((q) => (
            <button
              key={q}
              onClick={() => send(q)}
              disabled={loading}
              className="text-xs px-2.5 py-1 border border-gray-200 rounded-lg text-gray-500 hover:border-teal-300 hover:text-teal-600 transition-colors disabled:opacity-40"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Clear button */}
      {state.chatHistory.length > 0 && (
        <div className="px-4 pb-4">
          <button
            onClick={onClearChat}
            className="text-xs text-gray-400 hover:text-red-500 transition-colors"
          >
            Xoá lịch sử chat
          </button>
        </div>
      )}
    </Card>
  )
}

// ---------- Sub-components ----------

function Avatar({ role }: { role: 'user' | 'bot' }) {
  return (
    <div
      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0
        ${role === 'bot' ? 'bg-teal-100 text-teal-800' : 'bg-gray-100 text-gray-600'}`}
    >
      {role === 'bot' ? 'AI' : 'B'}
    </div>
  )
}

function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'
  const isDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches

  const renderLine = (line: string) => {
    // Chỉ render **bold** ở chế độ sáng
    if (isDark) return line

    const parts = line.split('**')
    if (parts.length === 1) return line

    return parts.map((part, idx) =>
      idx % 2 === 1 ? <strong key={idx}>{part}</strong> : <span key={idx}>{part}</span>
    )
  }

  return (
    <div className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : ''}`}>
      <Avatar role={message.role} />
      <div
        className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[80%] ${
          isUser
            ? 'bg-teal-500 text-white'
            : 'bg-white border border-gray-100 text-gray-800'
        }`}
      >
        {/* Render xuống dòng khi có \n */}
        {message.content.split('\n').map((line, i) => (
          <span key={i}>
            {renderLine(line)}
            {i < message.content.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  )
}
