'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { WeaknessArea } from '@/types/features'

interface WeaknessTrackerProps {
  weaknesses: WeaknessArea[]
}

export default function WeaknessTracker({ weaknesses }: WeaknessTrackerProps) {
  const { isDark } = useTheme()

  const sortedWeaknesses = [...weaknesses].sort((a, b) => a.averageScore - b.averageScore)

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
      <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        🎯 Areas for Improvement
      </h3>
      <p className={`text-sm mb-4 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
        Focus on these topics to strengthen your weak areas
      </p>

      <div className="space-y-3">
        {sortedWeaknesses.map((area, idx) => {
          const severity = area.averageScore < 40 ? 'critical' : area.averageScore < 60 ? 'warning' : 'good'
          const colors = {
            critical: { bg: 'from-red-500/20 to-pink-500/20', border: 'border-red-400/30', text: 'text-red-200', icon: '🔴' },
            warning: { bg: 'from-yellow-500/20 to-orange-500/20', border: 'border-yellow-400/30', text: 'text-yellow-200', icon: '🟡' },
            good: { bg: 'from-green-500/20 to-emerald-500/20', border: 'border-green-400/30', text: 'text-green-200', icon: '🟢' },
          }

          const colorScheme = colors[severity]

          return (
            <motion.div
              key={`${area.subject}-${area.topic}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-xl backdrop-blur-sm p-4 border transition-all ${
                isDark
                  ? `bg-gradient-to-r ${colorScheme.bg} ${colorScheme.border}`
                  : 'bg-white/30 border-white/40'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{colorScheme.icon}</span>
                    <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {area.subject} - {area.topic}
                    </p>
                  </div>
                  <p className={`text-xs ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
                    Failed {area.failureCount} time{area.failureCount !== 1 ? 's' : ''} • Last attempt:{' '}
                    {new Date(area.lastAttempt).toLocaleDateString()}
                  </p>
                </div>
                {area.suggestedRevision && <span className="text-lg">🔔</span>}
              </div>

              {/* Score Bar */}
              <div className="flex items-center gap-2">
                <div className={`h-2 flex-1 rounded-full ${isDark ? 'bg-white/10' : 'bg-white/40'}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${area.averageScore}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full rounded-full bg-gradient-to-r ${
                      severity === 'critical'
                        ? 'from-red-400 to-pink-400'
                        : severity === 'warning'
                          ? 'from-yellow-400 to-orange-400'
                          : 'from-green-400 to-emerald-400'
                    }`}
                  />
                </div>
                <p className={`text-sm font-bold w-12 text-right ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {area.averageScore}%
                </p>
              </div>

              {/* Revision Suggestion */}
              {area.suggestedRevision && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className={`mt-2 px-3 py-2 rounded-lg text-xs ${
                    isDark ? 'bg-white/20 text-white' : 'bg-white/30 text-slate-900'
                  }`}
                >
                  💡 Suggested action: Schedule a revision session for this topic
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Bottom CTA */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-full mt-4 py-2 rounded-lg font-semibold transition-all ${
          isDark
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
            : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
        }`}
      >
        📚 Create Revision Plan
      </motion.button>
    </motion.div>
  )
}
