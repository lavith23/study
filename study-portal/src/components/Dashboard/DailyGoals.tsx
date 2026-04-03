'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'

interface Goal {
  id: string
  title: string
  targetMinutes: number
  completedMinutes: number
  subject: string
}

interface DailyGoalsProps {
  goals: Goal[]
}

const subjectColors: Record<string, { bg: string; text: string; icon: string }> = {
  Physics: { bg: 'from-blue-500/20 to-cyan-500/20', text: 'text-blue-200', icon: '⚛️' },
  Maths: { bg: 'from-purple-500/20 to-pink-500/20', text: 'text-purple-200', icon: '📐' },
  Coding: { bg: 'from-green-500/20 to-emerald-500/20', text: 'text-green-200', icon: '💻' },
  Other: { bg: 'from-slate-500/20 to-gray-500/20', text: 'text-slate-200', icon: '📚' },
}

export default function DailyGoals({ goals }: DailyGoalsProps) {
  const { isDark } = useTheme()

  const totalTarget = goals.reduce((sum, g) => sum + g.targetMinutes, 0)
  const totalCompleted = goals.reduce((sum, g) => sum + g.completedMinutes, 0)
  const overallProgress = (totalCompleted / totalTarget) * 100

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
        📋 Today's Goals
      </h3>

      {/* Overall Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <p className={isDark ? 'text-white/80' : 'text-slate-700'}>Total Progress</p>
          <p className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {totalCompleted} / {totalTarget} mins
          </p>
        </div>
        <div className={`h-3 rounded-full ${isDark ? 'bg-white/10' : 'bg-white/40'}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(overallProgress, 100)}%` }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-green-400 to-blue-400"
          />
        </div>
      </div>

      {/* Individual Goals */}
      <div className="space-y-3">
        {goals.map((goal, idx) => {
          const progress = (goal.completedMinutes / goal.targetMinutes) * 100
          const colors = subjectColors[goal.subject] || subjectColors.Other
          const isCompleted = goal.completedMinutes >= goal.targetMinutes

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-xl backdrop-blur-sm p-3 border transition-all ${
                isDark
                  ? `bg-gradient-to-r ${colors.bg} border-white/10`
                  : 'bg-white/30 border-white/40'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{colors.icon}</span>
                  <p className={isDark ? 'text-white font-semibold' : 'text-slate-900 font-semibold'}>
                    {goal.title}
                  </p>
                  {isCompleted && <span className="text-lg">✅</span>}
                </div>
                <p className={`text-xs font-semibold ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                  {goal.completedMinutes} / {goal.targetMinutes}m
                </p>
              </div>
              <div className={`h-2 rounded-full ${isDark ? 'bg-white/10' : 'bg-white/40'} overflow-hidden`}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                />
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
