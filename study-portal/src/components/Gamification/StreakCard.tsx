'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'

interface StreakCardProps {
  streak: number
  totalSessions: number
}

export default function StreakCard({ streak, totalSessions }: StreakCardProps) {
  const { isDark } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
        isDark
          ? 'bg-gradient-to-br from-orange-500/20 to-red-500/20 border-orange-400/30'
          : 'bg-gradient-to-br from-orange-100/40 to-red-100/40 border-orange-300/50'
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${isDark ? 'text-orange-200' : 'text-orange-700'}`}>
            Study Streak
          </p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {streak}
            </span>
            <span className={`text-lg ${isDark ? 'text-orange-200' : 'text-orange-700'}`}>days</span>
          </div>
          <p className={`text-xs mt-2 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            {totalSessions} total sessions
          </p>
        </div>
        <div className="text-6xl">🔥</div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-4 h-1 bg-gradient-to-r from-orange-400 to-red-400 rounded-full origin-left"
      />
    </motion.div>
  )
}
