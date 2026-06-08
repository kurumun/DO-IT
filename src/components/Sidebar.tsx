import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Image, MessageCircle, Instagram, Settings, Bell } from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'ダッシュボード' },
  { to: '/posts', icon: Image, label: '投稿管理' },
  { to: '/messages', icon: MessageCircle, label: 'メッセージ' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#111111] border-r border-[#1f1f1f] flex flex-col h-full flex-shrink-0">
      {/* Logo */}
      <div className="p-6 border-b border-[#1f1f1f]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl instagram-gradient flex items-center justify-center flex-shrink-0">
            <Instagram size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-sm leading-tight">Instagram</h1>
            <p className="text-gray-400 text-xs">ダッシュボード</p>
          </div>
        </div>
      </div>

      {/* Profile */}
      <div className="p-4 mx-3 mt-4 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://picsum.photos/seed/myprofile/100/100"
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1a1a1a]" />
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold truncate">@my_account</p>
            <p className="text-gray-400 text-xs">125.4K フォロワー</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 mt-4 space-y-1">
        <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider px-3 mb-2">メニュー</p>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-[#1a1a1a] text-white border border-[#2a2a2a]'
                  : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                  isActive ? 'instagram-gradient' : 'bg-[#222] group-hover:bg-[#2a2a2a]'
                }`}>
                  <Icon size={16} className="text-white" />
                </div>
                {label}
                {to === '/messages' && (
                  <span className="ml-auto w-5 h-5 bg-pink-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    3
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 space-y-1 border-t border-[#1f1f1f] pt-4">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-[#1a1a1a] transition-all duration-200">
          <div className="w-8 h-8 rounded-lg bg-[#222] flex items-center justify-center flex-shrink-0">
            <Bell size={16} className="text-white" />
          </div>
          通知
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-[#1a1a1a] transition-all duration-200">
          <div className="w-8 h-8 rounded-lg bg-[#222] flex items-center justify-center flex-shrink-0">
            <Settings size={16} className="text-white" />
          </div>
          設定
        </button>
      </div>
    </aside>
  )
}
