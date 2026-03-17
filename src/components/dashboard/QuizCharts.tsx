// ============================================================
// components/dashboard/QuizCharts.tsx
// Tất cả biểu đồ phân tích kết quả quiz:
//   - Donut: tỉ lệ Có / Không
//   - Bar: câu trả lời theo thứ tự
//   - Radar: mức phụ thuộc AI theo nhóm chủ đề
//   - Dot grid: trực quan hoá màu từng câu
//   - Table: chi tiết từng câu
// ============================================================

'use client'

import { useEffect, useRef } from 'react'
import {
  Chart,
  ArcElement, DoughnutController,
  BarElement, BarController,
  RadarController, RadialLinearScale,
  PointElement, LineElement,
  CategoryScale, LinearScale,
  Tooltip, Legend,
} from 'chart.js'
import type { AppState, QuizAnswer } from '@/types'
import { QUIZ_QUESTIONS } from '@/lib/constants'
import { Card, CardTitle } from '../ui'

// Đăng ký các phần của Chart.js mà ta dùng (tree-shaking)
Chart.register(
  ArcElement, DoughnutController,
  BarElement, BarController,
  RadarController, RadialLinearScale,
  PointElement, LineElement,
  CategoryScale, LinearScale,
  Tooltip, Legend,
)

interface QuizChartsProps {
  state: AppState
}

/** Tên rút gọn của 10 câu hỏi để dùng làm label */
const SHORT_LABELS = [
  'Email/tin nhắn', 'Tóm tắt TL', 'Giải quyết VĐ',
  'Bài tập', 'Kế hoạch', 'Đọc sách',
  'Tự giải kỹ thuật', 'Ý tưởng', 'Giải trí', 'Viết báo cáo',
]

/** Tính xem câu trả lời có "thiên về AI" không */
function isAiAnswer(answer: QuizAnswer, isAiQuestion: boolean): boolean {
  return (isAiQuestion && answer === 'yes') || (!isAiQuestion && answer === 'no')
}

export function QuizCharts({ state }: QuizChartsProps) {
  const donutRef = useRef<HTMLCanvasElement>(null)
  const barRef   = useRef<HTMLCanvasElement>(null)
  const radarRef = useRef<HTMLCanvasElement>(null)

  // Refs lưu instance Chart để destroy trước khi tạo lại
  const donutInstance = useRef<Chart | null>(null)
  const barInstance   = useRef<Chart | null>(null)
  const radarInstance = useRef<Chart | null>(null)

  const answers = state.answers

  // Đếm Có / Không
  const yesCount = answers.filter((a) => a === 'yes').length
  const noCount  = answers.filter((a) => a === 'no').length

  // Màu từng bar theo loại câu trả lời
  const barColors = answers.map((a, i) => {
    if (QUIZ_QUESTIONS[i].isAiQuestion) return a === 'yes' ? '#D85A30' : '#97C459'
    return a === 'no' ? '#1D9E75' : '#EF9F27'
  })

  // Dữ liệu radar — 5 nhóm chủ đề
  const RADAR_GROUPS: { label: string; indices: number[] }[] = [
    { label: 'Học tập',   indices: [0, 1] },
    { label: 'Tư duy',    indices: [2, 6] },
    { label: 'Kế hoạch',  indices: [3, 4] },
    { label: 'Sáng tạo',  indices: [7, 8] },
    { label: 'Thói quen', indices: [5, 9] },
  ]
  const radarData = RADAR_GROUPS.map(({ indices }) => {
    const aiCount = indices.filter((i) => isAiAnswer(answers[i], QUIZ_QUESTIONS[i].isAiQuestion)).length
    return Math.round((aiCount / indices.length) * 100)
  })

  // Vẽ/cập nhật charts khi answers thay đổi
  useEffect(() => {
    if (!state.quizDone) return

    // --- Donut chart ---
    if (donutRef.current) {
      donutInstance.current?.destroy()
      donutInstance.current = new Chart(donutRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Có (dùng AI)', 'Không'],
          datasets: [{
            data: [yesCount, noCount],
            backgroundColor: ['#D85A30', '#1D9E75'],
            borderColor:     ['#fff', '#fff'],
            borderWidth: 3,
            hoverOffset: 8,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '65%',
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed} câu` } },
          },
        },
      })
    }

    // --- Bar chart ---
    if (barRef.current) {
      barInstance.current?.destroy()
      barInstance.current = new Chart(barRef.current, {
        type: 'bar',
        data: {
          labels: answers.map((_, i) => `C${i + 1}`),
          datasets: [{
            label: 'Câu trả lời',
            data: answers.map((a) => (a === 'yes' ? 1 : 0.5)),
            backgroundColor: barColors,
            borderRadius: 6,
            borderSkipped: false,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                title: (items) => SHORT_LABELS[items[0].dataIndex],
                label: (ctx) => ` ${answers[ctx.dataIndex] === 'yes' ? 'Có' : 'Không'}`,
              },
            },
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#888780', font: { size: 11 } } },
            y: { display: false, min: 0, max: 1.4 },
          },
        },
      })
    }

    // --- Radar chart ---
    if (radarRef.current) {
      radarInstance.current?.destroy()
      radarInstance.current = new Chart(radarRef.current, {
        type: 'radar',
        data: {
          labels: RADAR_GROUPS.map((g) => g.label),
          datasets: [{
            label: 'Mức dùng AI (%)',
            data: radarData,
            fill: true,
            backgroundColor: 'rgba(215, 90, 48, 0.12)',
            borderColor: '#D85A30',
            pointBackgroundColor: '#D85A30',
            pointBorderColor: '#fff',
            pointRadius: 4,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            r: {
              suggestedMin: 0,
              suggestedMax: 100,
              ticks: { display: false, stepSize: 25 },
              grid: { color: 'rgba(136, 135, 128, 0.2)' },
              pointLabels: { font: { size: 11 }, color: '#5F5E5A' },
            },
          },
        },
      })
    }

    // Cleanup khi component unmount
    return () => {
      donutInstance.current?.destroy()
      barInstance.current?.destroy()
      radarInstance.current?.destroy()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.quizDone, JSON.stringify(state.answers)])

  if (!state.quizDone) {
    return (
      <Card>
        <p className="text-center text-sm text-gray-400 py-8">
          Hãy hoàn thành khảo sát để xem phân tích cảm xúc
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {/* Row 1: Donut + Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Donut */}
        <Card>
          <CardTitle>Phân bổ câu trả lời</CardTitle>
          {/* Custom legend */}
          <div className="flex gap-4 mb-3">
            {[
              { color: '#D85A30', label: `Có — ${yesCount} câu` },
              { color: '#1D9E75', label: `Không — ${noCount} câu` },
            ].map((x) => (
              <span key={x.label} className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: x.color }} />
                {x.label}
              </span>
            ))}
          </div>
          <div className="relative h-44">
            <canvas ref={donutRef} />
          </div>
        </Card>

        {/* Bar */}
        <Card>
          <CardTitle>Câu trả lời theo thứ tự</CardTitle>
          <div className="flex gap-4 mb-3">
            {[
              { color: '#D85A30', label: 'Dùng AI nhiều' },
              { color: '#1D9E75', label: 'Tự lập'       },
            ].map((x) => (
              <span key={x.label} className="flex items-center gap-1.5 text-xs text-gray-500">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: x.color }} />
                {x.label}
              </span>
            ))}
          </div>
          <div className="relative h-44">
            <canvas ref={barRef} />
          </div>
        </Card>
      </div>

      {/* Row 2: Radar + Dot grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Radar */}
        <Card>
          <CardTitle>Radar — mức phụ thuộc AI theo nhóm</CardTitle>
          <div className="relative h-48">
            <canvas ref={radarRef} />
          </div>
        </Card>

        {/* Dot grid trực quan */}
        <Card>
          <CardTitle>Trực quan từng câu</CardTitle>
          <div className="flex flex-wrap gap-2 py-2">
            {answers.map((ans, i) => {
              const aiAns = isAiAnswer(ans, QUIZ_QUESTIONS[i].isAiQuestion)
              return (
                <div
                  key={i}
                  title={`Câu ${i + 1}: ${ans === 'yes' ? 'Có' : 'Không'} — ${QUIZ_QUESTIONS[i].text}`}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white cursor-default transition-transform hover:scale-110"
                  style={{ background: aiAns ? '#D85A30' : '#1D9E75' }}
                >
                  {i + 1}
                </div>
              )
            })}
          </div>
          <div className="flex gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="w-3 h-3 rounded-full bg-[#D85A30]" /> Phụ thuộc AI
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="w-3 h-3 rounded-full bg-[#1D9E75]" /> Tự lập
            </span>
          </div>
        </Card>
      </div>

      {/* Row 3: Bảng chi tiết */}
      <Card>
        <CardTitle>Chi tiết từng câu trả lời</CardTitle>
        <div className="divide-y divide-gray-50">
          {answers.map((ans, i) => {
            const aiAns = isAiAnswer(ans, QUIZ_QUESTIONS[i].isAiQuestion)
            return (
              <div key={i} className="flex items-center gap-3 py-2.5">
                <span className="text-xs text-gray-300 w-5 flex-shrink-0">{i + 1}</span>
                <p className="flex-1 text-xs text-gray-600 leading-relaxed">{QUIZ_QUESTIONS[i].text}</p>
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex-shrink-0"
                  style={
                    ans === 'yes'
                      ? { background: '#FAECE7', color: '#712B13' }
                      : { background: '#EAF3DE', color: '#27500A' }
                  }
                >
                  {ans === 'yes' ? 'Có' : 'Không'}
                </span>
                <span
                  className="text-[11px] font-medium px-2 py-0.5 rounded-full flex-shrink-0"
                  style={aiAns
                    ? { background: '#FAECE7', color: '#993C1D' }
                    : { background: '#E1F5EE', color: '#0F6E56' }
                  }
                >
                  {aiAns ? '⚠ AI' : '✓ Tốt'}
                </span>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
