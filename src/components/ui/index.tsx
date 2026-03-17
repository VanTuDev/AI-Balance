// ============================================================
// components/ui/index.tsx
// Các component UI tái sử dụng nhỏ (atomic design level).
// Tập trung ở đây để style nhất quán và dễ thay đổi theme.
// ============================================================

import { clsx } from 'clsx'
import type { ReactNode } from 'react'

// ---------- Card ----------

interface CardProps {
  children: ReactNode
  className?: string
  padding?: boolean
}

/** Container trắng có bo góc và viền mỏng */
export function Card({ children, className, padding = true }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-white border border-gray-100 rounded-xl',
        padding && 'p-5',
        className
      )}
    >
      {children}
    </div>
  )
}

// ---------- CardTitle ----------

/** Tiêu đề nhỏ in hoa ở đầu Card */
export function CardTitle({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase mb-3">
      {children}
    </p>
  )
}

// ---------- MetricCard ----------

interface MetricCardProps {
  label: string
  value: string | number
  sub?: string
  valueColor?: string
}

/** Card hiển thị 1 chỉ số quan trọng (score, count, ...) */
export function MetricCard({ label, value, sub, valueColor }: MetricCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase mb-1">
        {label}
      </p>
      <p
        className="text-2xl font-bold leading-none"
        style={{ color: valueColor ?? '#2C2C2A' }}
      >
        {value}
      </p>
      {sub && <p className="text-[11px] text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}

// ---------- Button ----------

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'sm' | 'md'
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:   'bg-teal-400 border-teal-400 text-white hover:bg-teal-600 hover:border-teal-600',
  secondary: 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50',
  danger:    'bg-red-50 border-red-200 text-red-700 hover:bg-red-100',
  ghost:     'bg-transparent border-transparent text-gray-500 hover:text-gray-700',
}

/** Nút bấm đa phong cách */
export function Button({ variant = 'secondary', size = 'md', className, children, ...rest }: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-lg border font-medium transition-all duration-150 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed',
        size === 'md' ? 'px-4 py-2 text-sm' : 'px-3 py-1.5 text-xs',
        variantStyles[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

// ---------- ProgressBar ----------

interface ProgressBarProps {
  value: number  // 0–100
  color?: string
}

/** Thanh tiến độ đơn giản */
export function ProgressBar({ value, color = '#1D9E75' }: ProgressBarProps) {
  return (
    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }}
      />
    </div>
  )
}

// ---------- Badge ----------

interface BadgeProps {
  children: ReactNode
  bg: string
  color: string
}

/** Nhãn tag nhỏ có màu sắc */
export function Badge({ children, bg, color }: BadgeProps) {
  return (
    <span
      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap"
      style={{ background: bg, color }}
    >
      {children}
    </span>
  )
}

// ---------- StatusBanner ----------

type BannerVariant = 'healthy' | 'warning' | 'danger'

const bannerStyles: Record<BannerVariant, { wrap: string; icon: string }> = {
  healthy: { wrap: 'bg-green-50  border-green-200',  icon: 'bg-green-200' },
  warning: { wrap: 'bg-amber-50  border-amber-200',  icon: 'bg-amber-200' },
  danger:  { wrap: 'bg-red-50    border-red-200',    icon: 'bg-red-200'   },
}

interface StatusBannerProps {
  variant: BannerVariant
  icon: string
  label: string
  title: string
}

/** Banner lớn hiển thị trạng thái cấp độ người dùng */
export function StatusBanner({ variant, icon, label, title }: StatusBannerProps) {
  const s = bannerStyles[variant]
  return (
    <div className={clsx('flex items-center gap-4 border rounded-xl p-5 mb-4', s.wrap)}>
      <div className={clsx('w-11 h-11 rounded-full flex items-center justify-center text-lg flex-shrink-0', s.icon)}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-500 mb-0.5">{label}</p>
        <p className="text-sm font-semibold text-gray-800">{title}</p>
      </div>
    </div>
  )
}
