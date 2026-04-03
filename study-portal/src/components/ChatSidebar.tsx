'use client'

import { useState } from 'react'
import { useTheme } from '@/context/ThemeContext'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatBubbleLeftIcon, XMarkIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline'

interface Message {
  id: string
  user: string
  text: string
  timestamp: Date
  avatar: string
}

export default function ChatSidebar() {
  const { isDark } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      user: 'Alex',
      text: 'Hey! Are you studying?',
      timestamp: new Date(),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    },
    {
      id: '2',
      user: 'You',
      text: 'Yeah, working on notes',
      timestamp: new Date(),
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
    },
  ])
  const [inputMessage, setInputMessage] = useState('')

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setMessages([
        ...messages,
        {
          id: Date.now().toString(),
          user: 'You',
          text: inputMessage,
          timestamp: new Date(),
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
        },
      ])
      setInputMessage('')
    }
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed bottom-8 right-8 p-4 rounded-full backdrop-blur-md transition-all z-40 ${
          isDark
            ? 'bg-purple-500/50 hover:bg-purple-500/70 text-white border border-purple-400/50'
            : 'bg-purple-400/60 hover:bg-purple-500/70 text-white border border-purple-300/50'
        }`}
      >
        <ChatBubbleLeftIcon className="w-6 h-6" />
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            />

            {/* Chat Window */}
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className={`fixed right-0 top-0 h-full w-96 rounded-l-3xl backdrop-blur-xl border-l transition-all z-50 flex flex-col ${
                isDark
                  ? 'bg-slate-900/90 border-white/10 shadow-2xl'
                  : 'bg-white/80 border-white/40'
              }`}
            >
              {/* Header */}
              <div
                className={`p-4 border-b transition-all ${
                  isDark ? 'border-white/10 bg-slate-800/50' : 'border-white/30 bg-white/50'
                } flex justify-between items-center`}
              >
                <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Live Chat
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => setIsOpen(false)}
                  className={`p-1 rounded-lg transition-colors ${
                    isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'
                  }`}
                >
                  <XMarkIcon className={`w-5 h-5 ${isDark ? 'text-white' : 'text-slate-900'}`} />
                </motion.button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <AnimatePresence>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`flex gap-2 ${msg.user === 'You' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.user !== 'You' && (
                        <img src={msg.avatar} alt={msg.user} className="w-8 h-8 rounded-full" />
                      )}
                      <div
                        className={`max-w-xs px-4 py-2 rounded-2xl backdrop-blur-sm ${
                          msg.user === 'You'
                            ? isDark
                              ? 'bg-purple-500/70 text-white'
                              : 'bg-purple-400/70 text-white'
                            : isDark
                              ? 'bg-white/10 text-white'
                              : 'bg-white/50 text-slate-900'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Input */}
              <div className={`p-4 border-t transition-all ${isDark ? 'border-white/10' : 'border-white/30'}`}>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type message..."
                    className={`flex-1 px-4 py-2 rounded-xl backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                      isDark
                        ? 'bg-white/10 border border-white/20 text-white placeholder-white/50'
                        : 'bg-white/50 border border-white/40 text-slate-900 placeholder-slate-600'
                    }`}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSendMessage}
                    className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
                  >
                    <PaperAirplaneIcon className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}