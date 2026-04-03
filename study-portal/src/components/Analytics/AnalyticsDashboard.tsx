'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { StudyAnalytics } from '@/types/features'

interface AnalyticsDashboardProps {
  analytics: StudyAnalytics
}

export default function AnalyticsDashboard({ analytics }: AnalyticsDashboardProps) {
  const { isDark } = useTheme()

  const hours = Math.floor(analytics.totalStudyTime / 60)
  const minutes = analytics.totalStudyTime % 60

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Total Study Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
            isDark
              ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-400/30'
              : 'bg-gradient-to-br from-cyan-100/40 to-blue-100/40 border-cyan-300/50'
          }`}
        >
          <p className={`text-sm font-medium mb-2 ${isDark ? 'text-cyan-200' : 'text-cyan-700'}`}>
            Total Study Time
          </p>
          <p className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {hours}h {minutes}m
          </p>
          <p className={`text-xs mt-2 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            Daily average: {analytics.dailyAverageTime} mins
          </p>
        </motion.div>

        {/* Most Productive Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
            isDark
              ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/30'
              : 'bg-gradient-to-br from-green-100/40 to-emerald-100/40 border-green-300/50'
          }`}
        >
          <p className={`text-sm font-medium mb-2 ${isDark ? 'text-green-200' : 'text-green-700'}`}>
            Most Productive Time
          </p>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {analytics.mostProductiveTime}
          </p>
          <p className={`text-xs mt-2 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            Peak performance window
          </p>
        </motion.div>
      </div>

      {/* Subject Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
          isDark
            ? 'bg-white/10 border-white/20'
            : 'bg-white/40 border-white/60'
        }`}
      >
        <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          📊 Study by Subject
        </h3>

        <div className="space-y-3">
          {analytics.subjectBreakdown.map((subject, idx) => {
            const maxHours = Math.max(...analytics.subjectBreakdown.map((s) => s.hours))
            const percentage = (subject.hours / maxHours) * 100

            return (
              <motion.div
                key={subject.subject}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
              >
                <div className="flex justify-between mb-1">
                  <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {subject.subject}
                  </p>
                  <p className={`text-sm font-bold ${isDark ? 'text-white/80' : 'text-slate-700'}`}>
                    {subject.hours}h
                  </p>
                </div>
                <div className={`h-2 rounded-full ${isDark ? 'bg-white/10' : 'bg-white/40'}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, delay: 0.4 + idx * 0.1 }}
                    className={`h-full rounded-full ${
                      ['from-blue-400 to-cyan-400', 'from-purple-400 to-pink-400', 'from-green-400 to-emerald-400', 'from-orange-400 to-red-400'][idx % 4]
                    } bg-gradient-to-r`}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Weekly Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
          isDark
            ? 'bg-white/10 border-white/20'
            : 'bg-white/40 border-white/60'
        }`}
      >
        <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          📈 Weekly Study Time
        </h3>

        <div className="flex items-end justify-around gap-2 h-32">
          {analytics.weeklyTrend.map((day, idx) => {
            const maxHours = Math.max(...analytics.weeklyTrend.map((d) => d.hours))
            const percentage = (day.hours / maxHours) * 100

            return (
              <motion.div
                key={day.day}
                initial={{ height: 0 }}
                animate={{ height: `${percentage}%` }}
                transition={{ duration: 1, delay: 0.4 + idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`flex-1 rounded-t-md bg-gradient-to-t from-purple-400 to-pink-400 cursor-pointer relative group`}
              >
                <div
                  className={`absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity ${
                    isDark ? 'bg-slate-800 text-white' : 'bg-slate-700 text-white'
                  }`}
                >
                  {day.hours}h
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="flex justify-around mt-4">
          {analytics.weeklyTrend.map((day) => (
            <p key={day.day} className={`text-xs font-semibold ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
              {day.day}
            </p>
          ))}
        </div>
      </motion.div>

      {/* Performance Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
          isDark
            ? 'bg-white/10 border-white/20'
            : 'bg-white/40 border-white/60'
        }`}
      >
        <h3 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          📉 Performance Trend
        </h3>

        <div className="flex items-end justify-around gap-2 h-24">
          {analytics.performanceTrend.map((point, idx) => {
            const percentage = point.score

            return (
              <motion.div
                key={idx}
                initial={{ height: 0 }}
                animate={{ height: `${percentage}%` }}
                transition={{ duration: 1, delay: 0.5 + idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`flex-1 rounded-t-md ${
                  point.score >= 80
                    ? 'bg-gradient-to-t from-green-400 to-emerald-400'
                    : point.score >= 60
                      ? 'bg-gradient-to-t from-yellow-400 to-orange-400'
                      : 'bg-gradient-to-t from-red-400 to-pink-400'
                } cursor-pointer relative group`}
              >
                <div
                  className={`absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity ${
                    isDark ? 'bg-slate-800 text-white' : 'bg-slate-700 text-white'
                  }`}
                >
                  {point.score}%
                </div>
              </motion.div>
            )
          })}
        </div>

        <p className={`text-xs mt-4 text-center ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
          ✅ Your scores are improving! Keep up the consistency.
        </p>
      </motion.div>
    </motion.div>
  )
}
