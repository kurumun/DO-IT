import { useState } from 'react'
import { Heart, MessageCircle, Calendar, Clock, Plus, X, SortAsc, Image as ImageIcon } from 'lucide-react'
import { posts as allPosts } from '../data/mockData'
import type { Post } from '../types'

type Tab = 'all' | 'published' | 'scheduled'
type SortKey = 'date' | 'likes' | 'comments'

interface NewPostForm {
  imageUrl: string
  caption: string
  scheduleDate: string
  scheduleTime: string
}

export default function Posts() {
  const [activeTab, setActiveTab] = useState<Tab>('all')
  const [sort, setSort] = useState<SortKey>('date')
  const [showModal, setShowModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [form, setForm] = useState<NewPostForm>({ imageUrl: '', caption: '', scheduleDate: '', scheduleTime: '' })

  const filtered = allPosts
    .filter((p) => activeTab === 'all' || p.status === activeTab)
    .sort((a, b) => {
      if (sort === 'likes') return b.likes - a.likes
      if (sort === 'comments') return b.comments - a.comments
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'all', label: 'すべて', count: allPosts.length },
    { key: 'published', label: '公開済み', count: allPosts.filter((p) => p.status === 'published').length },
    { key: 'scheduled', label: '予約済み', count: allPosts.filter((p) => p.status === 'scheduled').length },
  ]

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Tabs */}
        <div className="flex items-center bg-[#111111] border border-[#1f1f1f] rounded-xl p-1 gap-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === t.key
                  ? 'bg-[#1a1a1a] text-white border border-[#2a2a2a]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${activeTab === t.key ? 'bg-pink-600 text-white' : 'bg-[#222] text-gray-500'}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Sort */}
          <div className="flex items-center gap-2 bg-[#111111] border border-[#1f1f1f] rounded-xl px-3 py-2">
            <SortAsc size={14} className="text-gray-400" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-transparent text-gray-400 text-sm focus:outline-none cursor-pointer"
            >
              <option value="date">日付順</option>
              <option value="likes">いいね順</option>
              <option value="comments">コメント順</option>
            </select>
          </div>

          {/* New Post */}
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 instagram-gradient text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity"
          >
            <Plus size={16} />
            新規投稿
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((post) => (
          <div
            key={post.id}
            className="card card-hover cursor-pointer overflow-hidden group"
            onClick={() => setSelectedPost(post)}
          >
            <div className="relative">
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Status badge */}
              <span className={`absolute top-2 right-2 text-xs px-2 py-1 rounded-full font-medium ${
                post.status === 'published'
                  ? 'bg-green-600/90 text-white'
                  : 'bg-orange-600/90 text-white'
              }`}>
                {post.status === 'published' ? '公開済み' : '予約済み'}
              </span>
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="text-white text-sm font-medium">詳細を見る</span>
              </div>
            </div>
            <div className="p-3">
              <p className="text-gray-300 text-xs line-clamp-2 mb-2">{post.caption}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-3">
                  {post.status === 'published' ? (
                    <>
                      <span className="flex items-center gap-1">
                        <Heart size={11} className="text-pink-400" />
                        {post.likes.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle size={11} className="text-blue-400" />
                        {post.comments.toLocaleString()}
                      </span>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-orange-400">
                      <Clock size={11} />
                      予約中
                    </span>
                  )}
                </div>
                <span className="flex items-center gap-1">
                  <Calendar size={11} />
                  {post.date}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Post Detail Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-[#111111] border border-[#2a2a2a] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedPost.imageUrl} alt="" className="w-full h-64 object-cover" />
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  selectedPost.status === 'published' ? 'bg-green-600/90 text-white' : 'bg-orange-600/90 text-white'
                }`}>
                  {selectedPost.status === 'published' ? '公開済み' : '予約済み'}
                </span>
                <button onClick={() => setSelectedPost(null)} className="text-gray-400 hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>
              <p className="text-gray-300 text-sm mb-4">{selectedPost.caption}</p>
              <div className="flex items-center gap-5 text-sm border-t border-[#1f1f1f] pt-4">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <Heart size={15} className="text-pink-400" />
                  {selectedPost.likes.toLocaleString()} いいね
                </span>
                <span className="flex items-center gap-1.5 text-gray-400">
                  <MessageCircle size={15} className="text-blue-400" />
                  {selectedPost.comments.toLocaleString()} コメント
                </span>
                <span className="flex items-center gap-1.5 text-gray-400 ml-auto">
                  <Calendar size={15} />
                  {selectedPost.date}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Post Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-[#111111] border border-[#2a2a2a] rounded-2xl w-full max-w-md shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-[#1f1f1f]">
              <h3 className="text-white font-semibold">新規投稿を作成</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Image Preview */}
              <div>
                <label className="text-gray-400 text-xs block mb-1.5">画像URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://..."
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-pink-600 placeholder-gray-600 transition-colors"
                  />
                </div>
                {form.imageUrl && (
                  <img src={form.imageUrl} alt="preview" className="mt-2 w-full h-40 object-cover rounded-xl" />
                )}
                {!form.imageUrl && (
                  <div className="mt-2 w-full h-40 bg-[#1a1a1a] border border-dashed border-[#2a2a2a] rounded-xl flex flex-col items-center justify-center text-gray-600">
                    <ImageIcon size={28} />
                    <p className="text-xs mt-2">画像URLを入力してください</p>
                  </div>
                )}
              </div>

              {/* Caption */}
              <div>
                <label className="text-gray-400 text-xs block mb-1.5">キャプション</label>
                <textarea
                  rows={3}
                  placeholder="投稿のキャプションを入力..."
                  value={form.caption}
                  onChange={(e) => setForm({ ...form, caption: e.target.value })}
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-pink-600 placeholder-gray-600 resize-none transition-colors"
                />
              </div>

              {/* Schedule */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 text-xs block mb-1.5">予約日</label>
                  <input
                    type="date"
                    value={form.scheduleDate}
                    onChange={(e) => setForm({ ...form, scheduleDate: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-pink-600 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs block mb-1.5">時刻</label>
                  <input
                    type="time"
                    value={form.scheduleTime}
                    onChange={(e) => setForm({ ...form, scheduleTime: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-pink-600 transition-colors"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#2a2a2a] text-gray-400 text-sm font-medium hover:bg-[#1a1a1a] transition-colors"
                >
                  キャンセル
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl instagram-gradient text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  {form.scheduleDate ? '予約投稿' : '今すぐ投稿'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
