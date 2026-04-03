'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { Exam, StudySchedule } from '@/types/features'
import { CalendarDaysIcon, ClockIcon } from '@heroicons/react/24/outline'

interface SmartPlannerProps {
  exams: Exam[]
  schedule: StudySchedule[]
}

export default function SmartPlanner({ exams, schedule }: SmartPlannerProps) {
  const { isDark } = useTheme()

  const upcomingExams = [...exams].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(0, 3)

  return (
    <div className="space-y-4">
      {/* Exams Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
          isDark
            ? 'bg-gradient-to-br from-red-500/20 to-orange-500/20 border-red-400/30'
            : 'bg-gradient-to-br from-red-100/40 to-orange-100/40 border-red-300/50'
        }`}
      >
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <CalendarDaysIcon className="w-5 h-5" />
          Upcoming Exams
        </h3>

        <div className="space-y-3">
          {upcomingExams.length > 0 ? (
            upcomingExams.map((exam, idx) => {
              const daysLeft = Math.ceil(
                (new Date(exam.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
              )

              return (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-lg backdrop-blur-sm p-3 border ${
                    isDark
                      ? 'bg-white/10 border-white/20'
                      : 'bg-white/30 border-white/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {exam.name}
                    </p>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        daysLeft <= 7
                          ? 'bg-red-500/30 text-red-200'
                          : 'bg-yellow-500/30 text-yellow-200'
                      }`}
                    >
                      {daysLeft} days
                    </span>
                  </div>
                  <p className={`text-xs ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
                    {exam.subject} • {new Date(exam.date).toLocaleDateString()}
                  </p>
                  <div className={`h-1 rounded-full mt-2 ${isDark ? 'bg-white/10' : 'bg-white/30'}`}>
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-400 to-red-400"
                      style={{ width: `${Math.min((exam.estimatedStudyHours / 100) * 10, 100)}%` }}
                    />
                  </div>
                </motion.div>
              )
            })
          ) : (
            <p className={`text-sm ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
              No upcoming exams scheduled
            </p>
          )}
        </div>
      </motion.div>

      {/* Study Schedule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
          isDark
            ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-400/30'
            : 'bg-gradient-to-br from-blue-100/40 to-cyan-100/40 border-blue-300/50'
        }`}
      >
        <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          <ClockIcon className="w-5 h-5" />
          Auto-Generated Study Schedule
        </h3>

        <div className="space-y-2">
          {schedule.slice(0, 5).map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className={`rounded-lg backdrop-blur-sm p-3 border flex items-center justify-between ${
                isDark
                  ? 'bg-white/10 border-white/20'
                  : 'bg-white/30 border-white/40'
              }`}
            >
              <div className="flex-1">
                <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {item.topicToStudy}
                </p>
                <p className={`text-xs ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
                  {new Date(item.date).toLocaleDateString()} • {item.subject}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isDark
                    ? 'bg-blue-500/30 text-blue-200'
                    : 'bg-blue-200/50 text-blue-800'
                }`}
              >
                {item.duration}h
              </span>
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full mt-4 py-2 rounded-lg font-semibold transition-all text-sm ${
            isDark
              ? 'bg-blue-500/30 text-blue-200 hover:bg-blue-500/50'
              : 'bg-blue-200/50 text-blue-800 hover:bg-blue-300/50'
          }`}
        >
          📋 View Full Schedule
        </motion.button>
      </motion.div>
    </div>
  )
}
