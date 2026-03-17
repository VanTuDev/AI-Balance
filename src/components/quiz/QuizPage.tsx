// ============================================================
// components/quiz/QuizPage.tsx
// Trang khảo sát 10 câu hỏi. Quản lý state local (câu hiện tại,
// câu trả lời tạm) và gọi finishQuiz khi xong.
// ============================================================

'use client'

import { useState } from 'react'
import { clsx } from 'clsx'
import type { QuizAnswer, AppState } from '@/types'
import { QUIZ_QUESTIONS } from '@/lib/constants'
import { Card, Button, ProgressBar } from '../ui'
import type { TabKey } from '../ui/Navbar'

interface QuizPageProps {
  state: AppState
  onFinish: (answers: QuizAnswer[]) => void
  onReset: () => void
  onNavigate: (tab: TabKey) => void
}

export function QuizPage({ state, onFinish, onReset, onNavigate }: QuizPageProps) {
  // Index câu đang hiển thị (0–9)
  const [current, setCurrent] = useState(0)
  // Mảng câu trả lời tạm — chỉ submit khi hoàn thành hết
  const [draft, setDraft] = useState<QuizAnswer[]>(new Array(10).fill(null))

  const total = QUIZ_QUESTIONS.length

  // --- Nếu đã hoàn thành quiz → hiển thị kết quả ---
  if (state.quizDone) {
    const score = state.quizScore
    const cls =
      score > 5 ? '#E24B4A' : score > 3 ? '#BA7517' : '#1D9E75'
    const msg =
      score > 5
        ? '⚠️ Bạn đang lạm dụng AI khá nhiều. Hãy thử rèn luyện để cân bằng lại!'
        : score > 3
        ? '🔸 Bạn dùng AI ở mức vừa phải. Có thể cải thiện thêm!'
        : '✅ Rất tốt! Bạn đang cân bằng tốt giữa AI và kỹ năng thực!'

    return (
      <Card className="text-center">
        <p className="text-sm text-gray-400 mb-1">Điểm sử dụng AI</p>
        <p className="text-5xl font-bold my-3" style={{ color: cls }}>
          {score}<span className="text-2xl text-gray-300">/10</span>
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-sm mx-auto">{msg}</p>
        <div className="flex gap-2 justify-center flex-wrap">
          <Button variant="primary" onClick={() => onNavigate('chat')}>
            Nhờ AI tư vấn →
          </Button>
          <Button onClick={() => onNavigate('dashboard')}>
            Xem Dashboard →
          </Button>
          <Button variant="danger" onClick={() => { onReset(); setCurrent(0); setDraft(new Array(10).fill(null)) }}>
            Làm lại
          </Button>
        </div>
      </Card>
    )
  }

  // --- Đang làm quiz ---
  const q       = QUIZ_QUESTIONS[current]
  const answer  = draft[current]
  const pct     = (current / total) * 100
  const isLast  = current === total - 1

  const select = (val: QuizAnswer) => {
    const next = [...draft]
    next[current] = val
    setDraft(next)
  }

  const goNext = () => {
    if (!answer) return
    if (isLast) {
      onFinish(draft) // gửi kết quả lên hook
    } else {
      setCurrent((c) => c + 1)
    }
  }

  const goPrev = () => setCurrent((c) => Math.max(0, c - 1))

  return (
    <Card>
      {/* Thanh tiến độ */}
      <ProgressBar value={pct} />
      <p className="text-xs text-gray-400 mt-2 mb-4">
        Câu {current + 1} / {total}
      </p>

      {/* Câu hỏi */}
      <p className="text-base font-medium text-gray-800 mb-5 leading-relaxed">
        {q.text}
      </p>

      {/* 2 lựa chọn */}
      {(['yes', 'no'] as const).map((val) => (
        <button
          key={val}
          onClick={() => select(val)}
          className={clsx(
            'w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border text-sm text-left mb-2 transition-all duration-150',
            answer === val
              ? val === 'yes'
                ? 'border-coral-400 bg-coral-50 text-coral-800'
                : 'border-teal-400 bg-teal-50 text-teal-800'
              : 'border-gray-100 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
          )}
        >
          {/* Radio dot */}
          <span
            className={clsx(
              'w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center',
              answer === val
                ? val === 'yes' ? 'border-coral-400 bg-coral-400' : 'border-teal-400 bg-teal-400'
                : 'border-gray-300'
            )}
          >
            {answer === val && (
              <span className="w-2 h-2 rounded-full bg-white" />
            )}
          </span>
          {val === 'yes' ? 'Có, thường xuyên' : 'Không / Hiếm khi'}
        </button>
      ))}

      {/* Navigation buttons */}
      <div className="flex justify-between mt-5">
        <Button size="sm" onClick={goPrev} disabled={current === 0}>
          ← Quay lại
        </Button>
        <Button
          size="sm"
          variant="primary"
          onClick={goNext}
          disabled={!answer}
        >
          {isLast ? 'Hoàn thành ✓' : 'Tiếp theo →'}
        </Button>
      </div>
    </Card>
  )
}
