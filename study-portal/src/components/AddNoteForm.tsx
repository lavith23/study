'use client'

import { useState } from 'react'
import { Subject } from '@/types/note'
import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import { SparklesIcon } from '@heroicons/react/24/outline'

interface AddNoteFormProps {
  onNoteAdded: () => void
}

export default function AddNoteForm({ onNoteAdded }: AddNoteFormProps) {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState<Subject>('Physics')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { isDark } = useTheme()

  const subjects: Subject[] = ['Physics', 'Maths', 'Coding', 'Other']

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Note: Database integration moved to UserWorkStorage component
      // This is a legacy form - using Firebase auth + Firestore now
      setTitle('')
      setContent('')
      setSubject('Physics')
      onNoteAdded()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add note')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className={`rounded-2xl backdrop-blur-xl p-8 mb-8 border transition-all ${
        isDark
          ? 'bg-white/10 border-white/20 shadow-2xl'
          : 'bg-white/40 border-white/60 shadow-xl'
      }`}
    >
      <div className="flex items-center gap-2 mb-6">
        <SparklesIcon className="w-6 h-6 text-purple-400" />
        <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Create Note
        </h2>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`backdrop-blur-sm px-4 py-3 rounded-xl mb-4 border ${
            isDark
              ? 'bg-red-500/20 border-red-500/30 text-red-200'
              : 'bg-red-50/80 border-red-200 text-red-700'
          }`}
        >
          {error}
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <label htmlFor="title" className={`block text-sm font-semibold mb-2 ${
            isDark ? 'text-white/80' : 'text-slate-700'
          }`}>
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title"
            required
            className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              isDark
                ? 'bg-white/10 border border-white/20 text-white placeholder-white/50'
                : 'bg-white/50 border border-white/40 text-slate-900 placeholder-slate-600'
            }`}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <label htmlFor="subject" className={`block text-sm font-semibold mb-2 ${
            isDark ? 'text-white/80' : 'text-slate-700'
          }`}>
            Subject
          </label>
          <select
            id="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value as Subject)}
            className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              isDark
                ? 'bg-white/10 border border-white/20 text-white'
                : 'bg-white/50 border border-white/40 text-slate-900'
            }`}
          >
            {subjects.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-6">
        <label htmlFor="content" className={`block text-sm font-semibold mb-2 ${
          isDark ? 'text-white/80' : 'text-slate-700'
        }`}>
          Content
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter your note content"
          required
          rows={6}
          className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 ${
            isDark
              ? 'bg-white/10 border border-white/20 text-white placeholder-white/50'
              : 'bg-white/50 border border-white/40 text-slate-900 placeholder-slate-600'
          }`}
        />
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Adding...' : 'Add Note'}
      </motion.button>
    </motion.form>
  )
}