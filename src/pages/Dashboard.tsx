import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart
} from 'recharts'
import { Users, UserCheck, Image, TrendingUp, Heart, Eye, ArrowUpRight } from 'lucide-react'
import { analyticsData, topPosts } from '../data/mockData'

const statCards = [
  {
    label: 'フォロワー',
    sublabel: 'Followers',
    value: '125.4K',
    change: '+2.3%',
    icon: Users,
    color: 'from-pink-600 to-rose-500',
  },
  {
    label: 'フォロー中',
    sublabel: 'Following',
    value: '892',
    change: '+12',
    icon: UserCheck,
    color: 'from-purple-600 to-indigo-500',
  },
  {
    label: '投稿数',
    sublabel: 'Posts',
    value: '247',
    change: '+3',
    icon: Image,
    color: 'from-orange-500 to-yellow-400',
  },
  {
    label: 'エンゲージメント率',
    sublabel: 'Engagement Rate',
    value: '4.8%',
    change: '+0.6%',
    icon: TrendingUp,
    color: 'from-cyan-500 to-blue-500',
  },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3 shadow-xl">
        <p className="text-gray-400 text-xs mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
            {p.name}: {typeof p.value === 'number' && p.value > 1000
              ? (p.value / 1000).toFixed(1) + 'K'
              : p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const { followerGrowth, weeklyEngagement, weeklyReach } = analyticsData

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className="card card-hover p-5 flex items-start justify-between group cursor-default"
            >
              <div>
                <p className="text-gray-400 text-xs mb-1">{card.label}</p>
                <p className="text-white text-2xl font-bold">{card.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowUpRight size={12} className="text-green-400" />
                  <span className="text-green-400 text-xs font-medium">{card.change}</span>
                  <span className="text-gray-500 text-xs">今月</span>
                </div>
              </div>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center flex-shrink-0`}>
                <Icon size={18} className="text-white" />
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Follower Growth */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-semibold text-sm">フォロワー推移</h3>
              <p className="text-gray-500 text-xs">過去6ヶ月</p>
            </div>
            <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">+27.7K</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={followerGrowth} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="followerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#dc2743" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#dc2743" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#6b7280', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => (v / 1000).toFixed(0) + 'K'}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="followers"
                name="フォロワー"
                stroke="#dc2743"
                strokeWidth={2}
                fill="url(#followerGrad)"
                dot={{ fill: '#dc2743', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Engagement */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-semibold text-sm">週間エンゲージメント率</h3>
              <p className="text-gray-500 text-xs">曜日別</p>
            </div>
            <span className="text-xs text-pink-400 bg-pink-400/10 px-2 py-1 rounded-full">平均 4.8%</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyEngagement} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#bc1888" stopOpacity={1} />
                  <stop offset="95%" stopColor="#f09433" stopOpacity={1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fill: '#6b7280', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => v + '%'}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="rate" name="エンゲージメント率" fill="url(#engGrad)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Reach & Impressions */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold text-sm">リーチ・インプレッション</h3>
            <p className="text-gray-500 text-xs">週別推移</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-pink-500 inline-block" />
              <span className="text-gray-400 text-xs">リーチ</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-500 inline-block" />
              <span className="text-gray-400 text-xs">インプレッション</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={weeklyReach} margin={{ top: 5, right: 5, bottom: 0, left: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => (v / 1000).toFixed(0) + 'K'}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="reach" name="リーチ" fill="#ec4899" radius={[4, 4, 0, 0]} />
            <Bar dataKey="impressions" name="インプレッション" fill="#a855f7" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top Posts */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold text-sm">トップ投稿</h3>
            <p className="text-gray-500 text-xs">パフォーマンス上位3件</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {topPosts.map((post, idx) => (
            <div key={post.id} className="relative rounded-xl overflow-hidden group cursor-pointer">
              <img
                src={post.imageUrl}
                alt={`Top post ${idx + 1}`}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-2 left-2 w-6 h-6 instagram-gradient rounded-full flex items-center justify-center text-white text-xs font-bold">
                {idx + 1}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-3 text-white text-sm">
                  <span className="flex items-center gap-1">
                    <Heart size={13} className="text-pink-400" />
                    {post.likes.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye size={13} className="text-blue-400" />
                    {(post.likes * 12).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
