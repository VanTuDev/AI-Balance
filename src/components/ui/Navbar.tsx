// ============================================================
// components/ui/Navbar.tsx
// Thanh điều hướng trên cùng. Nhận tab hiện tại và callback
// khi người dùng click đổi tab.
// ============================================================

import { clsx } from 'clsx'

export type TabKey = 'home' | 'quiz' | 'chat' | 'todo' | 'dashboard'

interface NavTab {
  key: TabKey
  label: string
}

const TABS: NavTab[] = [
  { key: 'home',      label: 'Tổng quan'  },
  { key: 'quiz',      label: 'Khảo sát'   },
  { key: 'chat',      label: 'Tư vấn AI'  },
  { key: 'todo',      label: 'Nhiệm vụ'   },
  { key: 'dashboard', label: 'Dashboard'  },
]

interface NavbarProps {
  activeTab: TabKey
  onTabChange: (tab: TabKey) => void
}

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-20 px-4">
      <div className="max-w-4xl mx-auto flex items-center gap-1">
        {/* Logo */}
        <div className="flex items-center gap-2 py-4 pr-4 mr-2 font-bold text-sm text-gray-800 border-r border-gray-100">
          <span className="text-base">🌿</span>
          <span>AI Balance</span>
        </div>

        {/* Tabs */}
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={clsx(
              'py-4 px-3 text-[13px] font-medium border-b-2 transition-all duration-150 whitespace-nowrap',
              activeTab === tab.key
                ? 'text-teal-600 border-teal-400'
                : 'text-gray-500 border-transparent hover:text-gray-800'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
