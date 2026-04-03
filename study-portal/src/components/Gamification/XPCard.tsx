'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'

interface XPCardProps {
  currentXP: number
  nextLevelXP?: number
  level: number
}

export default function XPCard({ currentXP, nextLevelXP = 5000, level }: XPCardProps) {
  const { isDark } = useTheme()
  const progress = (currentXP / nextLevelXP) * 100

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
        isDark
          ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-400/30'
          : 'bg-gradient-to-br from-purple-100/40 to-pink-100/40 border-purple-300/50'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className={`text-sm font-medium ${isDark ? 'text-purple-200' : 'text-purple-700'}`}>
            Experience Points
          </p>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {currentXP.toLocaleString()}
          </p>
        </div>
        <div className="text-4xl">⚡</div>
      </div>

      <div className="space-y-2">
        <div className={`h-3 rounded-full ${isDark ? 'bg-white/10' : 'bg-white/40'}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
          />
        </div>
        <p className={`text-xs ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
          {currentXP.toLocaleString()} / {nextLevelXP.toLocaleString()} to Level {level + 1}
        </p>
      </div>
    </motion.div>
  )
}
