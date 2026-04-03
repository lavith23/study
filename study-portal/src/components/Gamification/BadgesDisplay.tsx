'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { Badge } from '@/types/features'

interface BadgesDisplayProps {
  badges: Badge[]
}

export default function BadgesDisplay({ badges }: BadgesDisplayProps) {
  const { isDark } = useTheme()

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
      <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        🏆 Badges ({badges.length})
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {badges.map((badge, idx) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.1 }}
            className={`rounded-xl backdrop-blur-sm p-4 text-center cursor-pointer transition-all group relative ${
              isDark
                ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-400/30 hover:bg-yellow-500/30'
                : 'bg-gradient-to-br from-yellow-100/40 to-yellow-200/40 border border-yellow-300/50 hover:bg-yellow-200/50'
            }`}
          >
            <div className="text-3xl mb-2">{badge.icon}</div>
            <p className={`text-xs font-bold ${isDark ? 'text-yellow-200' : 'text-yellow-800'}`}>
              {badge.name}
            </p>

            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: -5 }}
              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs whitespace-nowrap pointer-events-none ${
                isDark
                  ? 'bg-slate-800 text-white'
                  : 'bg-slate-700 text-white'
              }`}
            >
              {badge.description}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
