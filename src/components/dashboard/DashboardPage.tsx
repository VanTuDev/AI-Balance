// ============================================================
// components/dashboard/DashboardPage.tsx
// Trang dashboard tổng hợp: ghép tất cả widget lại với nhau.
//   - MetricCards: tóm tắt nhanh
//   - QuizCharts: biểu đồ phân tích quiz
//   - AnalogClock: đồng hồ kim
//   - Stopwatch: đồng hồ bấm giờ
// ============================================================

import type { AppState } from '@/types'
import { LEVEL_INFO } from '@/lib/constants'
import { MetricCard } from '../ui'
import { AnalogClock } from './AnalogClock'
import { Stopwatch } from './Stopwatch'
import { QuizCharts } from './QuizCharts'

interface DashboardPageProps {
  state: AppState
}

export function DashboardPage({ state }: DashboardPageProps) {
  const lv = LEVEL_INFO[state.level] ?? LEVEL_INFO.unknown

  // Tính màu điểm score
  const scoreColor = !state.quizDone
    ? '#888780'
    : state.quizScore > 5 ? '#E24B4A'
    : state.quizScore > 3 ? '#BA7517'
    : '#1D9E75'

  const yesCount = state.answers.filter((a) => a === 'yes').length
  const noCount  = state.answers.filter((a) => a === 'no').length

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-base font-semibold text-gray-800">Báo cáo phân tích</h2>
        <p className="text-xs text-gray-400 mt-0.5">
          {state.quizDone
            ? `Kết quả ngày ${new Date().toLocaleDateString('vi-VN')}`
            : 'Chưa có dữ liệu — hãy hoàn thành khảo sát trước'}
        </p>
      </div>

      {/* 4 Metric cards tóm tắt */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MetricCard
          label="Điểm AI"
          value={state.quizDone ? `${state.quizScore}/10` : '—'}
          sub="câu phụ thuộc AI"
          valueColor={scoreColor}
        />
        <MetricCard
          label="Trả lời Có"
          value={state.quizDone ? yesCount : '—'}
          sub="câu dùng AI"
          valueColor="#D85A30"
        />
        <MetricCard
          label="Trả lời Không"
          value={state.quizDone ? noCount : '—'}
          sub="câu tự lập"
          valueColor="#1D9E75"
        />
        <MetricCard
          label="Mức độ"
          value={lv.label}
          sub={state.quizScore > 5 ? 'Cần cân bằng' : state.quizDone ? 'Đang tốt!' : ''}
          valueColor={lv.color}
        />
      </div>

      {/* Đồng hồ + Bấm giờ cạnh nhau */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <AnalogClock />
        <Stopwatch />
      </div>

      {/* Toàn bộ biểu đồ quiz */}
      <QuizCharts state={state} />
    </div>
  )
}
