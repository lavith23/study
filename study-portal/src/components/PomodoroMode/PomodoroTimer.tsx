'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { PlayIcon, PauseIcon, ArrowPathIcon } from '@heroicons/react/24/outline'

interface PomodoroTimerProps {
  workMinutes?: number
  breakMinutes?: number
}

export default function PomodoroTimer({ workMinutes = 25, breakMinutes = 5 }: PomodoroTimerProps) {
  const { isDark } = useTheme()
  const [timeLeft, setTimeLeft] = useState(workMinutes * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [isWorkSession, setIsWorkSession] = useState(true)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)
  const [fullScreenMode, setFullScreenMode] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Session ended
            if (isWorkSession) {
              setSessionsCompleted((s) => s + 1)
            }
            setIsWorkSession(!isWorkSession)
            const newTime = isWorkSession ? breakMinutes * 60 : workMinutes * 60
            return newTime
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, isWorkSession, workMinutes, breakMinutes])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const progress = isWorkSession
    ? ((workMinutes * 60 - timeLeft) / (workMinutes * 60)) * 100
    : ((breakMinutes * 60 - timeLeft) / (breakMinutes * 60)) * 100

  if (fullScreenMode) {
    return (
      <div
        className={`fixed inset-0 flex items-center justify-center z-50 ${
          isDark
            ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-900'
            : 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100'
        }`}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div
            className={`text-8xl font-bold mb-8 ${
              isWorkSession
                ? isDark
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400'
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600'
                : isDark
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400'
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600'
            }`}
          >
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <p className={`text-2xl mb-8 ${isDark ? 'text-white/80' : 'text-slate-700'}`}>
            {isWorkSession ? '🎯 Focus Time' : '☕ Break Time'}
          </p>

          <div className="flex gap-4 justify-center mb-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRunning(!isRunning)}
              className="p-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              {isRunning ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsRunning(false)
                setTimeLeft(isWorkSession ? workMinutes * 60 : breakMinutes * 60)
              }}
              className="p-6 rounded-full bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800 transition-all"
            >
              <ArrowPathIcon className="w-8 h-8" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFullScreenMode(false)}
              className={`px-6 py-4 rounded-full font-semibold transition-all ${
                isDark
                  ? 'bg-white/20 text-white hover:bg-white/30'
                  : 'bg-white/40 text-slate-900 hover:bg-white/60'
              }`}
            >
              Exit
            </motion.button>
          </div>

          <p className={`text-lg ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            Sessions Completed: {sessionsCompleted}
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl backdrop-blur-xl p-8 border transition-all ${
        isDark
          ? 'bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border-purple-400/30'
          : 'bg-gradient-to-br from-purple-100/40 to-indigo-100/40 border-purple-300/50'
      }`}
    >
      <h3 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        🍅 Pomodoro Timer
      </h3>

      <div className="flex items-center justify-between mb-6">
        <div>
          <p className={`text-sm ${isDark ? 'text-purple-200' : 'text-purple-700'}`}>
            {isWorkSession ? 'Focus Session' : 'Break Time'}
          </p>
          <p className={`text-5xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </p>
          <p className={`text-sm mt-1 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            Sessions completed: {sessionsCompleted}
          </p>
        </div>
        <div className="text-6xl">{isWorkSession ? '🎯' : '☕'}</div>
      </div>

      <div className={`h-2 rounded-full mb-6 ${isDark ? 'bg-white/10' : 'bg-white/40'}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: 'linear' }}
          className={`h-full rounded-full ${
            isWorkSession
              ? 'bg-gradient-to-r from-purple-400 to-pink-400'
              : 'bg-gradient-to-r from-green-400 to-blue-400'
          }`}
        />
      </div>

      <div className="flex gap-3 mb-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsRunning(!isRunning)}
          className={`flex-1 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
            isDark
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
          }`}
        >
          {isRunning ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
          {isRunning ? 'Pause' : 'Start'}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsRunning(false)
            setTimeLeft(isWorkSession ? workMinutes * 60 : breakMinutes * 60)
          }}
          className={`flex-1 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
            isDark
              ? 'bg-white/10 text-white hover:bg-white/20'
              : 'bg-white/40 text-slate-900 hover:bg-white/60'
          }`}
        >
          <ArrowPathIcon className="w-5 h-5" />
          Reset
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setFullScreenMode(true)}
          className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
            isDark
              ? 'bg-white/10 text-white hover:bg-white/20'
              : 'bg-white/40 text-slate-900 hover:bg-white/60'
          }`}
        >
          Fullscreen
        </motion.button>
      </div>
    </motion.div>
  )
}
