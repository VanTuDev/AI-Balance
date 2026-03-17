// ============================================================
// hooks/useClock.ts
// Hook quản lý đồng hồ thời gian thực và bấm giờ.
// Tách riêng để component Clock/Stopwatch không cần biết
// về setInterval hay requestAnimationFrame.
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react'

// ---------- Đồng hồ thời gian thực ----------

/** Trả về Date hiện tại, cập nhật mỗi giây */
export function useClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id) // cleanup khi unmount
  }, [])

  return now
}

// ---------- Đồng hồ bấm giờ ----------

export interface LapRecord {
  index: number
  /** Tổng thời gian tích lũy tính bằng ms */
  elapsed: number
}

export interface StopwatchState {
  /** Số ms đã trôi qua */
  elapsed: number
  running: boolean
  laps: LapRecord[]
}

export function useStopwatch() {
  const [elapsed, setElapsed]   = useState(0)
  const [running, setRunning]   = useState(false)
  const [laps, setLaps]         = useState<LapRecord[]>([])
  const startRef = useRef<number>(0)  // timestamp lúc bắt đầu/tiếp tục
  const savedRef = useRef<number>(0)  // thời gian đã tích lũy trước lần pause gần nhất
  const rafRef   = useRef<number>(0)

  // Vòng lặp animation — cập nhật elapsed mỗi frame (~60fps)
  const tick = useCallback(() => {
    setElapsed(performance.now() - startRef.current + savedRef.current)
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  /** Bắt đầu hoặc tạm dừng */
  const toggle = useCallback(() => {
    setRunning((prev) => {
      if (!prev) {
        // Bắt đầu: lưu lại timestamp hiện tại để tính delta
        startRef.current = performance.now()
        rafRef.current = requestAnimationFrame(tick)
        return true
      } else {
        // Tạm dừng: lưu elapsed đã có để lần sau cộng tiếp
        savedRef.current += performance.now() - startRef.current
        cancelAnimationFrame(rafRef.current)
        return false
      }
    })
  }, [tick])

  /** Ghi nhận một vòng */
  const lap = useCallback(() => {
    const current = performance.now() - startRef.current + savedRef.current
    setLaps((prev) => [...prev, { index: prev.length + 1, elapsed: current }])
  }, [])

  /** Reset về 0 */
  const reset = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    setRunning(false)
    setElapsed(0)
    setLaps([])
    savedRef.current = 0
    startRef.current = 0
  }, [])

  // Cleanup khi component unmount
  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return { elapsed, running, laps, toggle, lap, reset }
}

// ---------- Helpers format ----------

/** Format ms → "MM:SS.t" (phút:giây.tenths) */
export function formatStopwatch(ms: number): string {
  const mins   = Math.floor(ms / 60000)
  const secs   = Math.floor((ms % 60000) / 1000)
  const tenths = Math.floor((ms % 1000) / 100)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`
}

/** Format Date → "HH:MM:SS" */
export function formatTime(d: Date): string {
  return d.toLocaleTimeString('vi-VN', { hour12: false })
}

/** Format Date → "Thứ X, ngày D tháng M năm Y" */
export function formatDate(d: Date): string {
  return d.toLocaleDateString('vi-VN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
}
