'use client'

import { useState, useCallback } from 'react'
import { Note, Subject } from '@/types/note'
import AddNoteForm from '@/components/AddNoteForm'
import SearchAndFilter from '@/components/SearchAndFilter'
import NoteGrid from '@/components/NoteGrid'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import { ArrowLeftOnRectangleIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline'

interface StudyDashboardProps {
  initialNotes: Note[]
}

export default function StudyDashboard({ initialNotes }: StudyDashboardProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubject, setSelectedSubject] = useState<Subject | 'All'>('All')
  const { user, logout } = useAuth()
  const { isDark, toggle } = useTheme()

  const refreshNotes = useCallback(() => {
    // Note: Database integration moved to UserWorkStorage component
    // This is a legacy component - using Firebase auth + Firestore now
    setNotes([])
  }, [])

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'
          : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
      }`}
    >
      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-all ${
          isDark
            ? 'bg-slate-900/50 border-white/10'
            : 'bg-white/40 border-white/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className={`text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent`}>
              StudyHub
            </h1>
          </motion.div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggle}
              className={`p-2 rounded-lg backdrop-blur-sm transition-all ${isDark ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
            >
              {isDark ? (
                <SunIcon className={`w-5 h-5 ${isDark ? 'text-yellow-400' : 'text-slate-900'}`} />
              ) : (
                <MoonIcon className={`w-5 h-5 ${isDark ? 'text-white' : 'text-slate-900'}`} />
              )}
            </motion.button>

            {user && (
              <>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border-2 border-purple-400"
                />
                <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {user.name}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={logout}
                  className={`p-2 rounded-lg backdrop-blur-sm transition-all ${isDark ? 'hover:bg-red-500/20' : 'hover:bg-red-100'}`}
                >
                  <ArrowLeftOnRectangleIcon className={`w-5 h-5 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
                </motion.button>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Your Study Materials
          </h2>
          <p className={`text-sm ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            Create, organize, and collaborate on your notes
          </p>
        </motion.div>

        <AddNoteForm onNoteAdded={refreshNotes} />

        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
        />

        <NoteGrid
          notes={notes}
          onNoteDeleted={refreshNotes}
          searchQuery={searchQuery}
          selectedSubject={selectedSubject}
        />
      </div>
    </div>
  )
}