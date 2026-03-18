'use client'

import { useMemo, useState } from 'react'
import { clsx } from 'clsx'
import {
  Activity,
  Leaf,
  Moon,
  Utensils,
  Users,
  Clock3,
  Sparkles,
  HeartHandshake,
  X,
  LogOut,
} from 'lucide-react'
import { Button, Card } from '@/components/ui'

type TipTag = 'Thể chất' | 'Tâm thần' | 'Ngủ' | 'Dinh dưỡng' | 'Xã hội' | 'Thời gian' | 'Sở thích' | 'Chuyên nghiệp'

type Tip = {
  id: string
  tag: TipTag
  title: string
  desc: string
  detail: string[]
  Icon: React.ComponentType<{ className?: string }>
  accent: 'blue' | 'purple' | 'indigo' | 'green' | 'pink' | 'orange' | 'teal' | 'red'
}

const tagPill: Record<TipTag, string> = {
  'Thể chất': 'bg-teal-50 text-teal-700 border border-teal-100',
  'Tâm thần': 'bg-purple-50 text-purple-700 border border-purple-100',
  'Ngủ': 'bg-indigo-50 text-indigo-700 border border-indigo-100',
  'Dinh dưỡng': 'bg-green-50 text-green-700 border border-green-100',
  'Xã hội': 'bg-pink-50 text-pink-700 border border-pink-100',
  'Thời gian': 'bg-amber-50 text-amber-800 border border-amber-100',
  'Sở thích': 'bg-cyan-50 text-cyan-800 border border-cyan-100',
  'Chuyên nghiệp': 'bg-red-50 text-red-700 border border-red-100',
}

const accentStyle: Record<Tip['accent'], { bg: string; ring: string }> = {
  blue: { bg: 'bg-blue-600', ring: 'ring-blue-100' },
  purple: { bg: 'bg-purple-600', ring: 'ring-purple-100' },
  indigo: { bg: 'bg-indigo-600', ring: 'ring-indigo-100' },
  green: { bg: 'bg-green-600', ring: 'ring-green-100' },
  pink: { bg: 'bg-pink-600', ring: 'ring-pink-100' },
  orange: { bg: 'bg-orange-600', ring: 'ring-orange-100' },
  teal: { bg: 'bg-teal-600', ring: 'ring-teal-100' },
  red: { bg: 'bg-red-600', ring: 'ring-red-100' },
}

const TIPS: Tip[] = [
  {
    id: 'exercise',
    tag: 'Thể chất',
    title: 'Bài tập',
    desc: 'Giải phóng endorphin.',
    detail: [
      'Đi bộ nhanh 10–15 phút, tập trung nhịp thở.',
      'Hít đất / plank 3 hiệp ngắn, vừa sức.',
      'Giãn cơ cổ–vai–lưng 3 phút sau mỗi 45 phút học.',
    ],
    Icon: Activity,
    accent: 'blue',
  },
  {
    id: 'meditation',
    tag: 'Tâm thần',
    title: 'Thiền',
    desc: 'Giảm lo âu, tăng tập trung.',
    detail: [
      'Ngồi thẳng lưng, nhắm mắt 2–5 phút.',
      'Đếm hơi thở: vào 1–2–3–4, ra 1–2–3–4.',
      'Khi xao nhãng, chỉ cần quay lại hơi thở.',
    ],
    Icon: Leaf,
    accent: 'purple',
  },
  {
    id: 'sleep',
    tag: 'Ngủ',
    title: 'Hãy nghỉ ngơi đầy đủ',
    desc: 'Bổ sung năng lượng.',
    detail: [
      'Tắt màn hình trước khi ngủ 30 phút.',
      'Đặt giờ ngủ cố định, ưu tiên 7–8 tiếng.',
      'Nếu khó ngủ: thử “body scan” 3 phút.',
    ],
    Icon: Moon,
    accent: 'indigo',
  },
  {
    id: 'nutrition',
    tag: 'Dinh dưỡng',
    title: 'Ăn uống lành mạnh',
    desc: 'Hãy giữ cho cơ thể luôn khoẻ mạnh.',
    detail: [
      'Uống nước: 1 ly mỗi 2–3 tiếng.',
      'Ăn nhẹ: chuối/sữa chua/hạt thay vì đồ ngọt.',
      'Giảm caffeine sau 15:00 để dễ ngủ.',
    ],
    Icon: Utensils,
    accent: 'green',
  },
  {
    id: 'social',
    tag: 'Xã hội',
    title: 'Kết nối với người khác',
    desc: 'Chia sẻ có thể giúp giảm căng thẳng.',
    detail: [
      'Nhắn 1 người bạn: “Hôm nay bạn sao rồi?”',
      'Ra ngoài 5–10 phút, nói chuyện trực tiếp nếu có thể.',
      'Nếu quá tải: nói rõ bạn cần được lắng nghe, không cần lời khuyên.',
    ],
    Icon: Users,
    accent: 'pink',
  },
  {
    id: 'time',
    tag: 'Thời gian',
    title: 'Quản lý thời gian',
    desc: 'Lên kế hoạch cho ngày của bạn.',
    detail: [
      'Chia việc lớn thành 3 việc nhỏ có thể làm ngay.',
      'Pomodoro 25/5 hoặc 45/10 tuỳ năng lượng.',
      'Viết 1 “việc quan trọng nhất” cho hôm nay.',
    ],
    Icon: Clock3,
    accent: 'orange',
  },
  {
    id: 'hobby',
    tag: 'Sở thích',
    title: 'Theo đuổi đam mê',
    desc: 'Hãy nạp lại năng lượng cho bản thân.',
    detail: [
      'Nghe nhạc, vẽ, chơi nhạc cụ 10 phút.',
      'Đi dạo và chụp 3 tấm ảnh bạn thấy đẹp.',
      'Tắt thông báo trong thời gian “nạp pin”.',
    ],
    Icon: Sparkles,
    accent: 'teal',
  },
  {
    id: 'support',
    tag: 'Chuyên nghiệp',
    title: 'Tìm kiếm sự hỗ trợ',
    desc: 'Hãy nói chuyện với chuyên gia tâm lý.',
    detail: [
      'Nếu căng thẳng kéo dài: cân nhắc gặp tư vấn viên.',
      'Viết ra điều bạn lo nhất và mức độ (1–10).',
      'Chuẩn bị 3 câu hỏi để buổi tư vấn hiệu quả.',
    ],
    Icon: HeartHandshake,
    accent: 'red',
  },
]

export function StressTipsPage({
  user,
  onLogout,
  onContinue,
}: {
  user: { name: string; email: string }
  onLogout: () => void
  onContinue: () => void
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = useMemo(() => TIPS.find((t) => t.id === selectedId) ?? null, [selectedId])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-start gap-4 justify-between">
          <div className="text-center flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-teal-800">Mẹo giảm căng thẳng</h1>
            <p className="text-sm text-gray-500 mt-2">Nhấp chuột để xem chi tiết.</p>
          </div>

          <button
            onClick={onLogout}
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors"
            title="Đăng xuất"
          >
            <LogOut className="w-4 h-4" />
            {user.name}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TIPS.map((tip) => {
            const a = accentStyle[tip.accent]
            return (
              <button
                key={tip.id}
                onClick={() => setSelectedId(tip.id)}
                className="text-left"
              >
                <Card className="p-5 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div
                      className={clsx(
                        'w-11 h-11 rounded-xl text-white flex items-center justify-center ring-8',
                        a.bg,
                        a.ring
                      )}
                    >
                      <tip.Icon className="w-5 h-5" />
                    </div>
                    <span className={clsx('text-[11px] font-semibold px-2.5 py-1 rounded-full', tagPill[tip.tag])}>
                      {tip.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-bold text-gray-900">{tip.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{tip.desc}</p>

                  <p className="text-sm font-semibold text-teal-700 mt-4">
                    Xem chi tiết →
                  </p>
                </Card>
              </button>
            )
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Button variant="primary" onClick={onContinue}>
            Tiếp tục →
          </Button>
        </div>
      </div>

      {/* Modal chi tiết */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectedId(null)} />
          <div className="relative w-full max-w-lg">
            <Card className="p-6 shadow-xl">
              <div className="flex items-start gap-3 justify-between">
                <div>
                  <p className={clsx('inline-flex text-[11px] font-semibold px-2.5 py-1 rounded-full', tagPill[selected.tag])}>
                    {selected.tag}
                  </p>
                  <h2 className="text-xl font-bold text-gray-900 mt-2">{selected.title}</h2>
                  <p className="text-sm text-gray-500 mt-1">{selected.desc}</p>
                </div>
                <button
                  onClick={() => setSelectedId(null)}
                  className="p-2 rounded-lg hover:bg-gray-50 text-gray-500"
                  aria-label="Đóng"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-2">
                {selected.detail.map((x, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                    <p className="text-sm text-gray-700 leading-relaxed">{x}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedId(null)}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Đóng
                </button>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

