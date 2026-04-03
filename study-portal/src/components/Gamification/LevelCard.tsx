'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'

interface LevelCardProps {
  level: number
  nextLevelProgress: number // 0-100
}

export default function LevelCard({ level, nextLevelProgress }: LevelCardProps) {
  const { isDark } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
        isDark
          ? 'bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border-indigo-400/30'
          : 'bg-gradient-to-br from-indigo-100/40 to-blue-100/40 border-indigo-300/50'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className={`text-sm font-medium ${isDark ? 'text-indigo-200' : 'text-indigo-700'}`}>
            Current Level
          </p>
          <p className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {level}
          </p>
        </div>
        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}
              strokeWidth="4"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="4"
              initial={{ strokeDashoffset: 226 }}
              animate={{ strokeDashoffset: 226 * (1 - nextLevelProgress / 100) }}
              strokeDasharray="226"
              strokeLinecap="round"
              transition={{ duration: 1 }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818CF8" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {nextLevelProgress}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
