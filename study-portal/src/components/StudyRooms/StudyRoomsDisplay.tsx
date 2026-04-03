'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { StudyRoom, RoomMessage } from '@/types/features'
import { UserGroupIcon, SparklesIcon } from '@heroicons/react/24/outline'

const mockRooms: StudyRoom[] = [
  {
    id: '1',
    name: 'Physics Study Group',
    type: 'discussion',
    createdBy: 'Alex',
    members: [
      { userId: '1', name: 'Alex', joinedAt: new Date(), isActive: true },
      { userId: '2', name: 'Sarah', joinedAt: new Date(), isActive: true },
      { userId: '3', name: 'John', joinedAt: new Date(), isActive: false },
    ],
    maxMembers: 10,
    createdAt: new Date(),
    messages: [
      { id: '1', userId: '1', userName: 'Alex', text: 'Who needs help with electromagnetism?', timestamp: new Date() },
      { id: '2', userId: '2', userName: 'Sarah', text: 'Me! Can you explain Faradays law?', timestamp: new Date() },
    ],
  },
  {
    id: '2',
    name: 'Silent Focus - Maths',
    type: 'silent',
    createdBy: 'Mike',
    members: [
      { userId: '1', name: 'Mike', joinedAt: new Date(), isActive: true },
      { userId: '2', name: 'Emma', joinedAt: new Date(), isActive: true },
    ],
    maxMembers: 20,
    createdAt: new Date(),
    messages: [],
  },
  {
    id: '3',
    name: 'Coding Challenge',
    type: 'discussion',
    createdBy: 'Dev Team',
    members: [
      { userId: '1', name: 'Dev Team', joinedAt: new Date(), isActive: true },
      { userId: '2', name: 'Coder1', joinedAt: new Date(), isActive: false },
    ],
    maxMembers: 15,
    createdAt: new Date(),
    messages: [],
  },
]

interface StudyRoomsProps {
  rooms?: StudyRoom[]
}

export default function StudyRoomsDisplay({ rooms = mockRooms }: StudyRoomsProps) {
  const { isDark } = useTheme()
  const [selectedRoom, setSelectedRoom] = useState<StudyRoom | null>(rooms[0] || null)
  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedRoom) {
      const newMsg: RoomMessage = {
        id: Date.now().toString(),
        userId: '1',
        userName: 'You',
        text: newMessage,
        timestamp: new Date(),
      }
      selectedRoom.messages.push(newMsg)
      setNewMessage('')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
        isDark
          ? 'bg-white/10 border-white/20'
          : 'bg-white/40 border-white/60'
      }`}
    >
      <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        <UserGroupIcon className="w-5 h-5" />
        Study Rooms
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-h-96">
        {/* Rooms List */}
        <div className="lg:col-span-1 space-y-2 overflow-y-auto">
          {rooms.map((room, idx) => {
            const activeCount = room.members.filter((m) => m.isActive).length
            return (
              <motion.button
                key={room.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setSelectedRoom(room)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                  selectedRoom?.id === room.id
                    ? isDark
                      ? 'bg-gradient-to-r from-purple-500/40 to-pink-500/40 border border-purple-400/50'
                      : 'bg-gradient-to-r from-purple-300/50 to-pink-300/50 border border-purple-400/70'
                    : isDark
                      ? 'bg-white/10 hover:bg-white/20'
                      : 'bg-white/30 hover:bg-white/50'
                }`}
              >
                <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {room.type === 'silent' ? '🤐' : '💬'} {room.name}
                </p>
                <p className={`text-xs ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                  {activeCount} active • {room.members.length}/{room.maxMembers}
                </p>
              </motion.button>
            )
          })}
        </div>

        {/* Room Chat */}
        {selectedRoom && (
          <motion.div
            key={selectedRoom.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-2 flex flex-col"
          >
            {/* Room Info */}
            <div className="mb-3">
              <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {selectedRoom.name}
              </p>
              <div className="flex gap-2 flex-wrap mt-1">
                {selectedRoom.members.map((member) => (
                  <span
                    key={member.userId}
                    className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${
                      member.isActive
                        ? isDark
                          ? 'bg-green-500/30 text-green-200'
                          : 'bg-green-300/50 text-green-900'
                        : isDark
                          ? 'bg-white/20 text-white/50'
                          : 'bg-white/30 text-slate-600'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${member.isActive ? 'bg-green-400' : 'bg-slate-400'}`} />
                    {member.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div
              className={`flex-1 overflow-y-auto mb-3 p-3 rounded-lg space-y-2 ${
                isDark ? 'bg-white/10' : 'bg-white/30'
              } min-h-32`}
            >
              {selectedRoom.messages.length > 0 ? (
                selectedRoom.messages.map((msg) => (
                  <div key={msg.id}>
                    <p className={`text-xs font-semibold ${isDark ? 'text-purple-200' : 'text-purple-900'}`}>
                      {msg.userName}
                    </p>
                    <p className={`text-sm ${isDark ? 'text-white/80' : 'text-slate-800'}`}>
                      {msg.text}
                    </p>
                  </div>
                ))
              ) : (
                <p className={`text-xs text-center ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
                  No messages yet. Start the conversation!
                </p>
              )}
            </div>

            {/* Message Input */}
            {selectedRoom.type === 'discussion' && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-white/10 border border-white/20 text-white placeholder-white/50 focus:ring-purple-500'
                      : 'bg-white/30 border border-white/40 text-slate-900 placeholder-slate-600 focus:ring-purple-500'
                  }`}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className={`px-3 py-2 rounded-lg font-semibold transition-all text-sm ${
                    !newMessage.trim()
                      ? isDark
                        ? 'bg-white/10 text-white/40 cursor-not-allowed'
                        : 'bg-white/20 text-slate-400 cursor-not-allowed'
                      : isDark
                        ? 'bg-purple-500/40 text-purple-200 hover:bg-purple-500/50'
                        : 'bg-purple-300/50 text-purple-900 hover:bg-purple-400/50'
                  }`}
                >
                  Send
                </motion.button>
              </div>
            )}

            {selectedRoom.type === 'silent' && (
              <p className={`text-xs text-center ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
                🤐 This is a silent focus room - no chatting allowed!
              </p>
            )}
          </motion.div>
        )}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-full mt-4 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
          isDark
            ? 'bg-white/10 text-white hover:bg-white/20'
            : 'bg-white/40 text-slate-900 hover:bg-white/60'
        }`}
      >
        <SparklesIcon className="w-4 h-4" />
        Create New Room
      </motion.button>
    </motion.div>
  )
}
