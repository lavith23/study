'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { useAuth } from '@/context/AuthContext'
import XPCard from '@/components/Gamification/XPCard'
import LevelCard from '@/components/Gamification/LevelCard'
import StreakCard from '@/components/Gamification/StreakCard'
import BadgesDisplay from '@/components/Gamification/BadgesDisplay'
import PomodoroTimer from '@/components/PomodoroMode/PomodoroTimer'
import DailyGoals from '@/components/Dashboard/DailyGoals'
import AIBuddyAvatar from '@/components/AIBuddy/AIBuddyAvatar'
import AnalyticsDashboard from '@/components/Analytics/AnalyticsDashboard'
import WeaknessTracker from '@/components/WeaknessTracker/WeaknessTracker'
import SmartPlanner from '@/components/Planner/SmartPlanner'
import YouTubeSearcher from '@/components/YouTube/YouTubeSearcher'
import PDFUploader from '@/components/PDFUploader/PDFUploader'
import UserWorkStorage from '@/components/WorkStorage/UserWorkStorage'
import { mockUserProfile, mockDailyGoals, mockAnalytics, mockWeaknessAreas, mockStudySchedule } from '@/utils/mockData'
import { SunIcon, MoonIcon, ArrowLeftOnRectangleIcon, HomeIcon, BeakerIcon, ChartBarIcon } from '@heroicons/react/24/outline'

type TabType = 'dashboard' | 'pomodoro' | 'analytics' | 'planner' | 'weakness' | 'youtube' | 'pdf' | 'work'

export default function EnhancedStudyDashboard() {
  const { isDark, toggle } = useTheme()
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState<TabType>('dashboard')

  const mockExams = [
    { id: '1', name: 'Physics Midterm', date: new Date(Date.now() + 14 * 86400000), subject: 'Physics', syllabus: 'Ch 1-8', estimatedStudyHours: 50 },
    { id: '2', name: 'Maths Finals', date: new Date(Date.now() + 30 * 86400000), subject: 'Maths', syllabus: 'Full Course', estimatedStudyHours: 80 },
    { id: '3', name: 'Chemistry Quiz', date: new Date(Date.now() + 7 * 86400000), subject: 'Chemistry', syllabus: 'Organic', estimatedStudyHours: 20 },
  ]

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'pomodoro', label: 'Focus', icon: '🍅' },
    { id: 'planner', label: 'Planner', icon: '📅' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'weakness', label: 'Improve', icon: '🎯' },
    { id: 'youtube', label: 'Videos', icon: '📺' },
    { id: 'pdf', label: 'PDFs', icon: '📄' },
    { id: 'work', label: 'Work', icon: '📚' },
  ]

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark
        ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-900'
        : 'bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50'
    }`}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-all ${
          isDark
            ? 'bg-slate-900/80 border-white/10'
            : 'bg-white/40 border-white/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              📚 Study Hub
            </h1>
            <p className={`text-sm ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
              Welcome back, {user?.name || 'Student'}!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggle}
              className={`p-2 rounded-lg backdrop-blur-sm transition-all ${
                isDark
                  ? 'bg-white/10 text-yellow-400 hover:bg-white/20'
                  : 'bg-white/40 text-slate-900 hover:bg-white/60'
              }`}
            >
              {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={logout}
              className={`p-2 rounded-lg backdrop-blur-sm transition-all ${
                isDark
                  ? 'bg-white/10 text-red-400 hover:bg-white/20'
                  : 'bg-white/40 text-red-600 hover:bg-white/60'
              }`}
            >
              <ArrowLeftOnRectangleIcon className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className={`border-t ${isDark ? 'border-white/10' : 'border-white/40'}`}>
          <div className="max-w-7xl mx-auto px-4 flex gap-2 overflow-x-auto py-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? isDark
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : isDark
                      ? 'bg-white/10 text-white/70 hover:bg-white/20'
                      : 'bg-white/40 text-slate-700 hover:bg-white/60'
                }`}
              >
                {tab.icon} {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Gamification Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <XPCard currentXP={mockUserProfile.xp} level={mockUserProfile.level} />
              <LevelCard level={mockUserProfile.level} nextLevelProgress={49} />
              <StreakCard streak={mockUserProfile.streak} totalSessions={156} />
              <AIBuddyAvatar userName={user?.name} currentMode="success" />
            </div>

            {/* Main Content Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 space-y-4">
                <DailyGoals goals={mockDailyGoals} />
                <BadgesDisplay badges={mockUserProfile.badges} />
              </div>

              <div>
                <PomodoroTimer />
              </div>
            </div>
          </motion.div>
        )}

        {/* Pomodoro Tab */}
        {activeTab === 'pomodoro' && (
          <motion.div
            key="pomodoro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto"
          >
            <PomodoroTimer />
          </motion.div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <motion.div
            key="analytics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <AnalyticsDashboard analytics={mockAnalytics} />
          </motion.div>
        )}

        {/* Planner Tab */}
        {activeTab === 'planner' && (
          <motion.div
            key="planner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <SmartPlanner exams={mockExams} schedule={mockStudySchedule} />
          </motion.div>
        )}

        {/* Weakness Tab */}
        {activeTab === 'weakness' && (
          <motion.div
            key="weakness"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <WeaknessTracker weaknesses={mockWeaknessAreas} />
          </motion.div>
        )}

        {/* YouTube Videos Tab */}
        {activeTab === 'youtube' && (
          <motion.div
            key="youtube"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-7xl mx-auto px-4"
          >
            <YouTubeSearcher />
          </motion.div>
        )}

        {/* PDF Uploader Tab */}
        {activeTab === 'pdf' && (
          <motion.div
            key="pdf"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-7xl mx-auto px-4"
          >
            <PDFUploader />
          </motion.div>
        )}

        {/* Work Storage Tab */}
        {activeTab === 'work' && (
          <motion.div
            key="work"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-7xl mx-auto px-4"
          >
            <UserWorkStorage />
          </motion.div>
        )}
      </div>
    </div>
  )
}
