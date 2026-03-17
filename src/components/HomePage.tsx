// ============================================================
// components/HomePage.tsx
// Trang tổng quan: hiển thị trạng thái cấp độ, metric nhanh,
// tiến độ todo, và nút điều hướng sang các trang khác.
// ============================================================

import type { AppState } from '@/types'
import type { TabKey } from './ui/Navbar'
import { LEVEL_INFO } from '@/lib/constants'
import {
  StatusBanner, MetricCard, Card, CardTitle,
  ProgressBar, Button
} from './ui'

interface HomePageProps {
  state: AppState
  onNavigate: (tab: TabKey) => void
  onResetQuiz: () => void
}

export function HomePage({ state, onNavigate, onResetQuiz }: HomePageProps) {
  const lv          = LEVEL_INFO[state.level] ?? LEVEL_INFO.unknown
  const doneCount   = state.todos.filter((t) => t.done).length
  const totalTodos  = state.todos.length
  const progressPct = Math.round((doneCount / totalTodos) * 100)

  // Màu thanh progress theo % hoàn thành
  const progressColor =
    progressPct >= 70 ? '#1D9E75' : progressPct >= 40 ? '#EF9F27' : '#E24B4A'

  // Màu điểm score
  const scoreColor =
    !state.quizDone ? '#888780'
    : state.quizScore > 5 ? '#E24B4A'
    : state.quizScore > 3 ? '#BA7517'
    : '#1D9E75'

  return (
    <div>
      {/* Banner cấp độ */}
      <StatusBanner
        variant={lv.cls}
        icon={lv.icon}
        label={lv.label}
        title={lv.title}
      />

      {/* 4 metric cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <MetricCard
          label="Điểm AI"
          value={state.quizDone ? `${state.quizScore}/10` : '—'}
          sub="câu phụ thuộc AI"
          valueColor={scoreColor}
        />
        <MetricCard
          label="Cấp độ"
          value={lv.label}
          valueColor={lv.color}
        />
        <MetricCard
          label="Hoàn thành"
          value={`${doneCount}/${totalTodos}`}
          sub="nhiệm vụ"
        />
        <MetricCard
          label="Tiến độ"
          value={`${progressPct}%`}
          sub="rèn luyện"
          valueColor={progressColor}
        />
      </div>

      {/* Thanh tiến độ */}
      <Card className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <CardTitle>Tiến độ rèn luyện</CardTitle>
          <span className="text-sm font-bold" style={{ color: progressColor }}>
            {progressPct}%
          </span>
        </div>
        <ProgressBar value={progressPct} color={progressColor} />
        <p className="text-xs text-gray-400 mt-2">
          Hoàn thành tất cả {totalTodos} nhiệm vụ để đạt cấp độ{' '}
          <span className="font-semibold text-teal-600">Người dùng tích cực</span>
        </p>
      </Card>

      {/* CTA điều hướng */}
      <Card>
        <CardTitle>Bước tiếp theo</CardTitle>
        {!state.quizDone ? (
          <>
            <p className="text-sm text-gray-500 mb-3">
              Bạn chưa làm khảo sát. Hãy bắt đầu để biết mức độ phụ thuộc AI.
            </p>
            <Button variant="primary" onClick={() => onNavigate('quiz')}>
              Làm khảo sát ngay →
            </Button>
          </>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-3">
              Nhờ AI tư vấn lộ trình rèn luyện, rồi hoàn thành các nhiệm vụ!
            </p>
            <div className="flex gap-2 flex-wrap">
              <Button variant="primary" onClick={() => onNavigate('chat')}>
                Tư vấn AI →
              </Button>
              <Button onClick={() => onNavigate('todo')}>
                Xem nhiệm vụ →
              </Button>
              <Button onClick={() => onNavigate('dashboard')}>
                Xem dashboard →
              </Button>
            </div>
          </>
        )}
      </Card>

      {/* Kết quả quiz cũ + nút làm lại */}
      {state.quizDone && (
        <Card className="mt-4">
          <CardTitle>Kết quả khảo sát gần nhất</CardTitle>
          <p className="text-sm text-gray-600">
            Bạn trả lời{' '}
            <span className="font-semibold" style={{ color: scoreColor }}>
              {state.quizScore} câu
            </span>{' '}
            liên quan đến việc hay dùng AI.{' '}
            {state.quizScore > 5
              ? 'Bạn đang lạm dụng AI — hãy cân bằng lại nhé!'
              : 'Bạn đang dùng AI ở mức ổn định.'}
          </p>
          <Button size="sm" className="mt-3" onClick={onResetQuiz}>
            Làm lại khảo sát
          </Button>
        </Card>
      )}
    </div>
  )
}
