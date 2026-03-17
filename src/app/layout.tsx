// ============================================================
// app/layout.tsx
// Root layout của Next.js App Router.
// Load font Be Vietnam Pro và áp dụng Tailwind base styles.
// ============================================================

import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import './globals.css'

// Cấu hình font Google — Next.js tự động tối ưu hoá
const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AI Balance — FPT University',
  description: 'Khảo sát và rèn luyện để cân bằng việc sử dụng AI',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={beVietnam.variable}>
      <body className="bg-gray-50 text-gray-800 antialiased">
        {children}
      </body>
    </html>
  )
}
