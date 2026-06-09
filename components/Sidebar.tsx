'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/tasks', label: 'Tasks', icon: '⬛' },
  { href: '/calendar', label: 'Calendar', icon: '📅' },
  { href: '/projects', label: 'Projects', icon: '📁' },
  { href: '/diary', label: 'Diary', icon: '📓' },
  { href: '/docs', label: 'Reports', icon: '📄' },
  { href: '/team', label: 'Team', icon: '👥' },
  { href: '/youtube', label: 'YouTube', icon: '▶' },
  { href: '/x', label: 'X', icon: '𝕏' },
  { href: '/news', label: 'News', icon: '📰' },
  { href: '/logs', label: 'Logs', icon: '📋' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 flex-shrink-0 bg-[#111111] border-r border-[#2a2a2a] flex flex-col h-screen">
      <div className="px-4 py-5 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold">C</div>
          <span className="text-sm font-semibold text-white tracking-tight">Control Center</span>
        </div>
      </div>

      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? 'bg-[#1e1e2e] text-white font-medium'
                  : 'text-[#888] hover:text-[#ccc] hover:bg-[#1a1a1a]'
              }`}
            >
              <span className="text-base w-5 text-center">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-3 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-2">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=owner&backgroundColor=b6e3f4"
            alt="owner"
            className="w-7 h-7 rounded-full bg-[#2a2a2a]"
          />
          <div>
            <p className="text-xs font-medium text-white">owner</p>
            <p className="text-[10px] text-[#555]">Owner</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
