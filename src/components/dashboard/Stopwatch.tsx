// ============================================================
// components/dashboard/Stopwatch.tsx
// Đồng hồ bấm giờ độ chính xác 1/10 giây.
// Dùng requestAnimationFrame (thông qua useStopwatch hook)
// để tránh drift của setInterval.
// ============================================================

'use client'

import { useStopwatch, formatStopwatch } from '@/hooks/useClock'
import { Card, CardTitle, Button } from '../ui'

export function Stopwatch() {
  const { elapsed, running, laps, toggle, lap, reset } = useStopwatch()

  return (
    <Card>
      <CardTitle>Đồng hồ bấm giờ</CardTitle>

      {/* Hiển thị thời gian chính */}
      <p className="text-4xl font-bold tracking-widest text-center text-gray-800 tabular-nums my-4">
        {formatStopwatch(elapsed)}
      </p>

      {/* Đếm số vòng */}
      {laps.length > 0 && (
        <p className="text-center text-xs text-gray-400 mb-2">{laps.length} vòng</p>
      )}

      {/* Nút điều khiển */}
      <div className="flex gap-2 justify-center mb-4">
        <Button variant={running ? 'danger' : 'primary'} onClick={toggle}>
          {running ? 'Dừng' : elapsed > 0 ? 'Tiếp tục' : 'Bắt đầu'}
        </Button>
        <Button disabled={!running && elapsed === 0 || !running} onClick={lap}>
          Vòng
        </Button>
        <Button variant="danger" onClick={reset}>
          Reset
        </Button>
      </div>

      {/* Lịch sử các vòng */}
      {laps.length > 0 && (
        <div className="border-t border-gray-50 pt-3">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-2">
            Lịch sử vòng
          </p>
          <div className="flex flex-wrap gap-1.5">
            {laps.map((lp) => (
              <span
                key={lp.index}
                className="text-xs font-medium px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-100"
              >
                V{lp.index}: {formatStopwatch(lp.elapsed)}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
