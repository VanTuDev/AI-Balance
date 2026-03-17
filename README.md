# 🌿 AI Balance — FPT University

Ứng dụng khảo sát và rèn luyện giúp sinh viên cân bằng việc sử dụng AI.

## Tính năng

| Trang | Mô tả |
|-------|-------|
| **Tổng quan** | Dashboard nhanh: cấp độ, tiến độ, điều hướng |
| **Khảo sát** | 10 câu hỏi trắc nghiệm → tính điểm phụ thuộc AI |
| **Tư vấn AI** | Chat với Anthropic API để nhận lộ trình rèn luyện |
| **Nhiệm vụ** | Danh sách todo phân loại, đánh tick → lên cấp |
| **Dashboard** | Biểu đồ phân tích + đồng hồ kim + bấm giờ |

## Cài đặt & Chạy

```bash
# 1. Cài dependencies
npm install

# 2. Chạy dev server
npm run dev

# 3. Mở trình duyệt
# http://localhost:3000
```

## Cấu trúc thư mục

```
src/
├── app/
│   ├── layout.tsx        # Root layout, Google Font
│   ├── page.tsx          # Entry point, điều hướng tab
│   └── globals.css       # Tailwind + global styles
│
├── types/
│   └── index.ts          # Tất cả TypeScript interfaces
│
├── lib/
│   ├── constants.ts      # Câu hỏi, todos, cấu hình màu
│   └── storage.ts        # localStorage utilities
│
├── hooks/
│   ├── useAppState.ts    # Central state management
│   └── useClock.ts       # Đồng hồ + bấm giờ
│
└── components/
    ├── ui/               # Atomic UI components
    │   ├── index.tsx     # Card, Button, Badge, ...
    │   └── Navbar.tsx    # Thanh điều hướng
    ├── HomePage.tsx      # Trang tổng quan
    ├── quiz/
    │   └── QuizPage.tsx  # 10 câu khảo sát
    ├── chat/
    │   └── ChatPage.tsx  # Chat với AI
    ├── todo/
    │   └── TodoPage.tsx  # Danh sách nhiệm vụ
    └── dashboard/
        ├── DashboardPage.tsx  # Ghép các widget
        ├── AnalogClock.tsx    # Đồng hồ kim (Canvas)
        ├── Stopwatch.tsx      # Đồng hồ bấm giờ
        └── QuizCharts.tsx     # Biểu đồ Chart.js
```

## Ghi chú

- **Không cần backend** — tất cả chạy client-side
- **Dữ liệu** lưu trong `localStorage` với key `ai_balance_v1`
- **Chat AI** gọi thẳng Anthropic API từ trình duyệt
- **Groq** (nếu muốn thay): sửa endpoint trong `ChatPage.tsx`
