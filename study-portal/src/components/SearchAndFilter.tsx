'use client'

import { Subject } from '@/types/note'
import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

interface SearchAndFilterProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedSubject: Subject | 'All'
  onSubjectChange: (subject: Subject | 'All') => void
}

export default function SearchAndFilter({
  searchQuery,
  onSearchChange,
  selectedSubject,
  onSubjectChange,
}: SearchAndFilterProps) {
  const { isDark } = useTheme()
  const subjects: (Subject | 'All')[] = ['All', 'Physics', 'Maths', 'Coding', 'Other']

  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 mb-8">
      {/* Search Bar */}
      <div className="relative">
        <MagnifyingGlassIcon className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
          isDark ? 'text-white/40' : 'text-slate-600'
        }`} />
        <input
          type="text"
          placeholder="Search notes by title..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className={`w-full pl-12 pr-4 py-3 rounded-xl backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 border ${
            isDark
              ? 'bg-white/10 border-white/20 text-white placeholder-white/50'
              : 'bg-white/50 border-white/40 text-slate-900 placeholder-slate-600'
          }`}
        />
      </div>

      {/* Subject Tabs */}
      <div className="flex flex-wrap gap-3">
        {subjects.map((subject, idx) => (
          <motion.button
            key={subject}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onSubjectChange(subject)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-2 rounded-full font-semibold backdrop-blur-sm transition-all border ${
              selectedSubject === subject
                ? isDark
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-purple-400/50'
                  : 'bg-gradient-to-r from-purple-400 to-pink-400 text-white border-purple-300/50'
                : isDark
                  ? 'bg-white/10 text-white border-white/20 hover:bg-white/15'
                  : 'bg-white/30 text-slate-900 border-white/40 hover:bg-white/40'
            }`}
          >
            {subject}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}