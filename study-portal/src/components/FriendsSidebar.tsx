'use client'

import { useState } from 'react'
import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import { UserGroupIcon, UserPlusIcon, CheckIcon } from '@heroicons/react/24/outline'

interface Friend {
  id: string
  name: string
  avatar: string
  status: 'online' | 'offline'
}

interface FriendRequest {
  id: string
  name: string
  avatar: string
}

export default function FriendsSidebar() {
  const { isDark } = useTheme()
  const [friends, setFriends] = useState<Friend[]>([
    { id: '1', name: 'Alex Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', status: 'online' },
    { id: '2', name: 'Sarah Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', status: 'online' },
    { id: '3', name: 'Mike Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', status: 'offline' },
    { id: '4', name: 'Emily Davis', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily', status: 'online' },
  ])
  const [requests, setRequests] = useState<FriendRequest[]>([
    { id: '1', name: 'John Doe', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
  ])

  const acceptRequest = (id: string) => {
    const request = requests.find((r) => r.id === id)
    if (request) {
      setFriends([...friends, { ...request, status: 'offline' }])
      setRequests(requests.filter((r) => r.id !== id))
    }
  }

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`hidden lg:flex lg:w-80 lg:flex-col rounded-r-3xl backdrop-blur-xl border-r transition-all h-screen overflow-hidden ${
        isDark
          ? 'bg-slate-900/50 border-white/10 shadow-2xl'
          : 'bg-white/40 border-white/60'
      }`}
    >
      {/* Header */}
      <div
        className={`p-4 border-b transition-all ${
          isDark ? 'border-white/10 bg-slate-800/50' : 'border-white/30 bg-white/50'
        }`}
      >
        <div className="flex items-center gap-2 mb-4">
          <UserGroupIcon className={`w-5 h-5 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
          <h2 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>Friends</h2>
        </div>

        {/* Friend Requests */}
        {requests.length > 0 && (
          <div className="space-y-2">
            <p className={`text-xs font-semibold ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
              Friend Requests ({requests.length})
            </p>
            {requests.map((request) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center justify-between p-2 rounded-lg transition-all ${
                  isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                <div className="flex items-center gap-2 flex-1">
                  <img
                    src={request.avatar}
                    alt={request.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className={`text-xs font-semibold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {request.name}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => acceptRequest(request.id)}
                  className="p-1 rounded-lg bg-green-500/70 hover:bg-green-600 text-white"
                >
                  <CheckIcon className="w-4 h-4" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Friends List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <p className={`text-xs font-semibold mb-3 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
          Online Friends ({friends.filter((f) => f.status === 'online').length})
        </p>

        {friends.map((friend) => (
          <motion.div
            key={friend.id}
            whileHover={{ x: 4 }}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer ${
              isDark
                ? 'hover:bg-white/10 bg-white/5'
                : 'hover:bg-white/40 bg-white/20'
            }`}
          >
            <div className="relative">
              <img
                src={friend.avatar}
                alt={friend.name}
                className="w-10 h-10 rounded-full"
              />
              <div
                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 transition-all ${
                  friend.status === 'online'
                    ? 'bg-green-500 border-green-600'
                    : isDark
                      ? 'bg-slate-600 border-slate-700'
                      : 'bg-slate-300 border-slate-400'
                }`}
              />
            </div>
            <div className="flex-1">
              <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {friend.name}
              </p>
              <p className={`text-xs ${
                friend.status === 'online'
                  ? isDark ? 'text-green-400' : 'text-green-600'
                  : isDark ? 'text-slate-500' : 'text-slate-500'
              }`}>
                {friend.status === 'online' ? 'Online' : 'Offline'}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Friend Button */}
      <div className={`p-4 border-t transition-all ${isDark ? 'border-white/10' : 'border-white/30'}`}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600"
        >
          <UserPlusIcon className="w-4 h-4" />
          Add Friend
        </motion.button>
      </div>
    </motion.div>
  )
}