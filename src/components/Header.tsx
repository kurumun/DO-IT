import { useLocation } from 'react-router-dom'
import { Search, Bell, TrendingUp } from 'lucide-react'

const pageTitles: Record<string, { ja: string; en: string }> = {
  '/dashboard': { ja: 'アナリティクス', en: 'Analytics Dashboard' },
  '/posts': { ja: '投稿管理', en: 'Post Management' },
  '/messages': { ja: 'メッセージ', en: 'DMs & Comments' },
}

export default function Header() {
  const location = useLocation()
  const title = pageTitles[location.pathname] ?? { ja: 'ダッシュボード', en: 'Dashboard' }

  return (
    <header className="bg-[#111111] border-b border-[#1f1f1f] px-6 py-4 flex items-center justify-between flex-shrink-0">
      <div>
        <h2 className="text-white font-bold text-xl">{title.ja}</h2>
        <p className="text-gray-500 text-xs mt-0.5">{title.en}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="検索..."
            className="bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-xl pl-9 pr-4 py-2 w-52 focus:outline-none focus:border-pink-600 placeholder-gray-600 transition-colors"
          />
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl flex items-center justify-center hover:border-pink-600 transition-colors">
          <Bell size={16} className="text-gray-400" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-pink-600 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
            5
          </span>
        </button>

        {/* Trending */}
        <button className="hidden sm:flex items-center gap-2 px-4 py-2 instagram-gradient rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity">
          <TrendingUp size={15} />
          <span>レポート</span>
        </button>

        {/* Avatar */}
        <img
          src="https://picsum.photos/seed/myprofile/100/100"
          alt="Profile"
          className="w-9 h-9 rounded-xl object-cover border-2 border-pink-600 cursor-pointer hover:opacity-80 transition-opacity"
        />
      </div>
    </header>
  )
}
