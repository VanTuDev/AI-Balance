// ============================================================
// components/dashboard/AnalogClock.tsx
// Đồng hồ kim vẽ bằng Canvas HTML5.
// Nhận Date từ hook useClock() và render mỗi giây.
// ============================================================

'use client'

import { useEffect, useRef } from 'react'
import { useClock, formatTime, formatDate } from '@/hooks/useClock'
import { Card, CardTitle } from '../ui'

export function AnalogClock() {
  const now    = useClock()       // Date cập nhật mỗi giây
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Vẽ lại đồng hồ mỗi khi `now` thay đổi
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const cx = 60, cy = 60, r = 54
    const isDark = matchMedia('(prefers-color-scheme: dark)').matches

    // Màu sắc tuỳ chế độ sáng/tối
    const bg    = isDark ? '#1e1e1c' : '#F1EFE8'
    const rim   = isDark ? '#3a3a38' : '#D3D1C7'
    const tick  = isDark ? '#5a5a58' : '#B4B2A9'

    ctx.clearRect(0, 0, 120, 120)

    // Mặt đồng hồ
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, 2 * Math.PI)
    ctx.fillStyle = bg
    ctx.fill()
    ctx.strokeStyle = rim
    ctx.lineWidth = 2
    ctx.stroke()

    // Vạch giờ (12 vạch, vạch chính to hơn)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6 - Math.PI / 2
      const isMain = i % 3 === 0
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * (r - (isMain ? 12 : 7)), cy + Math.sin(a) * (r - (isMain ? 12 : 7)))
      ctx.lineTo(cx + Math.cos(a) * (r - 3),                 cy + Math.sin(a) * (r - 3))
      ctx.strokeStyle = tick
      ctx.lineWidth = isMain ? 2 : 1
      ctx.stroke()
    }

    const h  = now.getHours()
    const m  = now.getMinutes()
    const s  = now.getSeconds()

    /** Helper vẽ 1 kim */
    const drawHand = (angle: number, length: number, color: string, width: number) => {
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(angle) * length, cy + Math.sin(angle) * length)
      ctx.strokeStyle = color
      ctx.lineWidth   = width
      ctx.lineCap     = 'round'
      ctx.stroke()
    }

    // Góc của từng kim (tính từ 12 giờ, ngược chiều kim đồng hồ = -π/2)
    drawHand((((h % 12) + m / 60) * Math.PI) / 6     - Math.PI / 2, 28, '#D85A30', 3.5) // kim giờ (coral)
    drawHand(((m + s / 60) * Math.PI) / 30            - Math.PI / 2, 40, '#1D9E75', 2.5) // kim phút (teal)
    drawHand((s * Math.PI) / 30                       - Math.PI / 2, 48, '#534AB7', 1.5) // kim giây (purple)

    // Điểm tâm
    ctx.beginPath()
    ctx.arc(cx, cy, 4, 0, 2 * Math.PI)
    ctx.fillStyle = isDark ? '#D3D1C7' : '#2C2C2A'
    ctx.fill()
  }, [now])

  return (
    <Card>
      <CardTitle>Đồng hồ thời gian thực</CardTitle>
      <div className="flex flex-col items-center gap-2 py-2">
        <canvas ref={canvasRef} width={120} height={120} />
        <p className="text-2xl font-bold tracking-wider text-gray-800 tabular-nums">
          {formatTime(now)}
        </p>
        <p className="text-xs text-gray-400 capitalize">{formatDate(now)}</p>
      </div>
      {/* Chú thích màu kim */}
      <div className="flex gap-4 justify-center mt-3">
        {[
          { color: '#D85A30', label: 'Giờ'  },
          { color: '#1D9E75', label: 'Phút' },
          { color: '#534AB7', label: 'Giây' },
        ].map((x) => (
          <span key={x.label} className="flex items-center gap-1 text-[11px] text-gray-400">
            <span className="w-3 h-0.5 rounded-full" style={{ background: x.color }} />
            {x.label}
          </span>
        ))}
      </div>
    </Card>
  )
}
