'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { motivationalAvatarPhrases } from '@/utils/mockData'

type PhraseType = keyof typeof motivationalAvatarPhrases

interface AIBuddyAvatarProps {
  userName?: string
  currentMode?: PhraseType
}

export default function AIBuddyAvatar({ userName = 'Student', currentMode = 'success' }: AIBuddyAvatarProps) {
  const { isDark } = useTheme()
  const [phrase, setPhrase] = useState('')
  const [showPhrase, setShowPhrase] = useState(true)

  useEffect(() => {
    const phrases = motivationalAvatarPhrases[currentMode] || motivationalAvatarPhrases.success
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)]
    setPhrase(randomPhrase)
    setShowPhrase(true)

    const timer = setTimeout(() => setShowPhrase(false), 3000)
    return () => clearTimeout(timer)
  }, [currentMode])

  const emotions: Record<PhraseType, { emoji: string; color: string }> = {
    success: { emoji: '😊', color: 'from-yellow-400 to-orange-400' },
    struggle: { emoji: '😌', color: 'from-blue-400 to-cyan-400' },
    break: { emoji: '😴', color: 'from-purple-400 to-pink-400' },
    start: { emoji: '🚀', color: 'from-green-400 to-emerald-400' },
  }

  const { emoji, color } = emotions[currentMode] || emotions.success

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
        isDark
          ? 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-indigo-400/30'
          : 'bg-gradient-to-br from-indigo-100/40 to-purple-100/40 border-indigo-300/50'
      }`}
    >
      <div className="text-center">
        <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          ✨ Study Buddy
        </h3>

        {/* Avatar */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="w-24 h-24 mx-auto mb-4 relative"
        >
          <div
            className={`w-full h-full rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-5xl shadow-lg relative overflow-hidden`}
          >
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-white/20"
              animate={{
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            {emoji}
          </div>

          {/* Eyes blink */}
          <motion.div
            animate={{
              height: [10, 10, 2, 10],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              times: [0, 0.7, 0.75, 1],
            }}
            className="absolute top-8 left-6 w-2 bg-slate-900 rounded-full"
          />
          <motion.div
            animate={{
              height: [10, 10, 2, 10],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              times: [0, 0.7, 0.75, 1],
            }}
            className="absolute top-8 right-6 w-2 bg-slate-900 rounded-full"
          />
        </motion.div>

        {/* Motivational Phrase */}
        <AnimatePresence>
          {showPhrase && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className={`mb-4 px-4 py-2 rounded-lg font-semibold text-sm inline-block ${
                isDark
                  ? 'bg-white/20 text-white'
                  : 'bg-white/40 text-slate-900'
              }`}
            >
              {phrase}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status Text */}
        <p className={`text-sm ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
          Keep going, {userName}! 💪
        </p>
      </div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={`mt-4 p-3 rounded-lg text-xs ${
          isDark
            ? 'bg-white/10 text-white/80'
            : 'bg-white/30 text-slate-700'
        }`}
      >
        <p className="font-semibold mb-1">💡 Tip of the day:</p>
        <p>
          {currentMode === 'success' && '✅ Celebrate small wins! Every step counts.'}
          {currentMode === 'struggle' && '🤔 It\'s okay to struggle. Every expert was once a beginner.'}
          {currentMode === 'break' && '☕ A good break boosts productivity. Take time to rest.'}
          {currentMode === 'start' && '🎯 Start with the most challenging topic when fresh.'}
        </p>
      </motion.div>
    </motion.div>
  )
}
