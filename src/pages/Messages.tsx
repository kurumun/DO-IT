import { useState } from 'react'
import { Send, Heart, MessageCircle, Reply, Search, MoreVertical } from 'lucide-react'
import { dmConversations, comments } from '../data/mockData'
import type { DMConversation } from '../types'

type Tab = 'dms' | 'comments'

export default function Messages() {
  const [tab, setTab] = useState<Tab>('dms')
  const [selectedConv, setSelectedConv] = useState<DMConversation>(dmConversations[0])
  const [replyText, setReplyText] = useState('')
  const [likedComments, setLikedComments] = useState<Set<string>>(
    new Set(comments.filter((c) => c.liked).map((c) => c.id))
  )
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyComment, setReplyComment] = useState('')

  const toggleLike = (id: string) => {
    setLikedComments((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const unreadCount = dmConversations.filter((d) => d.unread).length

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex items-center bg-[#111111] border border-[#1f1f1f] rounded-xl p-1 gap-1 w-fit">
        <button
          onClick={() => setTab('dms')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            tab === 'dms' ? 'bg-[#1a1a1a] text-white border border-[#2a2a2a]' : 'text-gray-400 hover:text-white'
          }`}
        >
          <MessageCircle size={14} />
          ダイレクトメッセージ
          {unreadCount > 0 && (
            <span className="w-5 h-5 bg-pink-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {unreadCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setTab('comments')}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            tab === 'comments' ? 'bg-[#1a1a1a] text-white border border-[#2a2a2a]' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Reply size={14} />
          コメント
          <span className="w-5 h-5 bg-[#222] text-gray-400 text-xs rounded-full flex items-center justify-center">
            {comments.length}
          </span>
        </button>
      </div>

      {/* DMs Panel */}
      {tab === 'dms' && (
        <div className="card flex h-[calc(100vh-230px)] overflow-hidden">
          {/* Conversation List */}
          <div className="w-72 border-r border-[#1f1f1f] flex flex-col flex-shrink-0">
            <div className="p-3 border-b border-[#1f1f1f]">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="検索..."
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white text-xs rounded-lg pl-7 pr-3 py-2 focus:outline-none focus:border-pink-600 placeholder-gray-600"
                />
              </div>
            </div>
            <div className="overflow-y-auto flex-1">
              {dmConversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConv(conv)}
                  className={`w-full flex items-center gap-3 p-3 transition-colors text-left ${
                    selectedConv.id === conv.id
                      ? 'bg-[#1a1a1a] border-l-2 border-pink-600'
                      : 'hover:bg-[#1a1a1a] border-l-2 border-transparent'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <img src={conv.avatar} alt={conv.username} className="w-10 h-10 rounded-full object-cover" />
                    {conv.unread && (
                      <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-pink-600 rounded-full border-2 border-[#111]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className={`text-sm truncate ${conv.unread ? 'text-white font-semibold' : 'text-gray-300'}`}>
                        {conv.username}
                      </p>
                      <span className="text-gray-500 text-[10px] flex-shrink-0 ml-1">{conv.timestamp}</span>
                    </div>
                    <p className={`text-xs truncate mt-0.5 ${conv.unread ? 'text-gray-300' : 'text-gray-500'}`}>
                      {conv.lastMessage}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Conversation View */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Conv Header */}
            <div className="px-4 py-3 border-b border-[#1f1f1f] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={selectedConv.avatar} alt={selectedConv.username} className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <p className="text-white text-sm font-semibold">{selectedConv.username}</p>
                  <p className="text-gray-500 text-xs">アクティブ</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-white transition-colors">
                <MoreVertical size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {selectedConv.messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}>
                  {!msg.fromMe && (
                    <img src={selectedConv.avatar} alt="" className="w-7 h-7 rounded-full object-cover mr-2 flex-shrink-0 self-end" />
                  )}
                  <div
                    className={`max-w-[70%] px-3.5 py-2.5 rounded-2xl text-sm ${
                      msg.fromMe
                        ? 'instagram-gradient text-white rounded-br-sm'
                        : 'bg-[#1a1a1a] border border-[#2a2a2a] text-gray-200 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.fromMe ? 'text-white/60 text-right' : 'text-gray-500'}`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply Input */}
            <div className="p-3 border-t border-[#1f1f1f]">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="メッセージを入力..."
                  className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-pink-600 placeholder-gray-600 transition-colors"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && replyText.trim()) setReplyText('')
                  }}
                />
                <button
                  onClick={() => setReplyText('')}
                  disabled={!replyText.trim()}
                  className="w-10 h-10 instagram-gradient text-white rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-40"
                >
                  <Send size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comments Panel */}
      {tab === 'comments' && (
        <div className="space-y-3">
          {comments.map((comment) => (
            <div key={comment.id} className="card p-4 hover:bg-[#1a1a1a] transition-colors">
              <div className="flex items-start gap-3">
                <img src={comment.avatar} alt={comment.username} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-white text-sm font-semibold">{comment.username}</span>
                      <span className="text-gray-600 text-xs">投稿#{comment.postId}</span>
                    </div>
                    <span className="text-gray-500 text-xs flex-shrink-0">{comment.timestamp}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{comment.text}</p>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => toggleLike(comment.id)}
                      className={`flex items-center gap-1 text-xs transition-colors ${
                        likedComments.has(comment.id) ? 'text-pink-400' : 'text-gray-500 hover:text-pink-400'
                      }`}
                    >
                      <Heart size={13} fill={likedComments.has(comment.id) ? 'currentColor' : 'none'} />
                      いいね
                    </button>
                    <button
                      onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-400 transition-colors"
                    >
                      <Reply size={13} />
                      返信
                    </button>
                  </div>

                  {/* Reply input */}
                  {replyingTo === comment.id && (
                    <div className="mt-3 flex items-center gap-2">
                      <input
                        type="text"
                        value={replyComment}
                        onChange={(e) => setReplyComment(e.target.value)}
                        placeholder={`@${comment.username} に返信...`}
                        className="flex-1 bg-[#0a0a0a] border border-[#2a2a2a] text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-pink-600 placeholder-gray-600 transition-colors"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            setReplyingTo(null)
                            setReplyComment('')
                          }
                          if (e.key === 'Escape') setReplyingTo(null)
                        }}
                      />
                      <button
                        onClick={() => { setReplyingTo(null); setReplyComment('') }}
                        className="px-3 py-2 instagram-gradient text-white text-xs rounded-lg hover:opacity-90 transition-opacity"
                      >
                        送信
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
