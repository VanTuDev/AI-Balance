// ============================================================
// components/todo/TodoPage.tsx
// Trang nhiệm vụ rèn luyện. Hiển thị danh sách todos với tag
// màu sắc, cho phép đánh dấu hoàn thành, reset tất cả.
// ============================================================

import type { AppState } from '@/types'
import { TAG_CONFIG } from '@/lib/constants'
import { Card, CardTitle, Badge, ProgressBar, StatusBanner, Button } from '../ui'
import type { TabKey } from '../ui/Navbar'

interface TodoPageProps {
  state: AppState
  onToggle: (id: number) => void
  onReset: () => void
  onNavigate: (tab: TabKey) => void
}

export function TodoPage({ state, onToggle, onReset, onNavigate }: TodoPageProps) {
  const todos     = state.todos
  const doneCount = todos.filter((t) => t.done).length
  const total     = todos.length
  const allDone   = doneCount === total
  const pct       = Math.round((doneCount / total) * 100)

  const progressColor =
    pct >= 70 ? '#1D9E75' : pct >= 40 ? '#EF9F27' : '#E24B4A'

  return (
    <div>
      {/* Banner nếu hoàn thành tất cả */}
      {allDone && (
        <StatusBanner
          variant="healthy"
          icon="🏆"
          label="Hoàn thành xuất sắc!"
          title="Bạn đã đạt cấp độ Người dùng tích cực!"
        />
      )}

      <Card>
        {/* Header + progress */}
        <div className="flex items-center justify-between mb-2">
          <CardTitle>Nhiệm vụ hôm nay</CardTitle>
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={
              doneCount === total
                ? { background: '#EAF3DE', color: '#27500A' }
                : doneCount > total / 2
                ? { background: '#FAEEDA', color: '#633806' }
                : { background: '#FCEBEB', color: '#791F1F' }
            }
          >
            {doneCount}/{total}
          </span>
        </div>
        <ProgressBar value={pct} color={progressColor} />

        {/* Danh sách todos */}
        <div className="mt-4 divide-y divide-gray-50">
          {todos.map((todo) => {
            const tag = TAG_CONFIG[todo.tag]
            return (
              <div key={todo.id} className="flex items-start gap-3 py-3">
                {/* Checkbox tuỳ chỉnh */}
                <button
                  onClick={() => onToggle(todo.id)}
                  className={`mt-0.5 w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all duration-150
                    ${todo.done
                      ? 'bg-teal-400 border-teal-400'
                      : 'border-gray-300 hover:border-teal-300'}`}
                  aria-label={todo.done ? 'Bỏ đánh dấu' : 'Đánh dấu hoàn thành'}
                >
                  {todo.done && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>

                {/* Nội dung */}
                <p className={`flex-1 text-sm leading-relaxed ${todo.done ? 'text-gray-300 line-through' : 'text-gray-700'}`}>
                  {todo.text}
                </p>

                {/* Tag */}
                <Badge bg={tag.bg} color={tag.color}>
                  {tag.label}
                </Badge>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-2 mt-3 flex-wrap">
        <Button size="sm" variant="danger" onClick={onReset}>
          Reset nhiệm vụ
        </Button>
        <Button size="sm" variant="primary" onClick={() => onNavigate('chat')}>
          Thêm từ AI tư vấn →
        </Button>
      </div>
    </div>
  )
}
