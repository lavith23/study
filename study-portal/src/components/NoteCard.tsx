'use client'

import { Note } from '@/types/note'
import DeleteNoteButton from './DeleteNoteButton'
import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'

interface NoteCardProps {
  note: Note
  onNoteDeleted: () => void
}

export default function NoteCard({ note, onNoteDeleted }: NoteCardProps) {
  const { isDark } = useTheme()

  const subjectColors: Record<string, { light: string; dark: string }> = {
    Physics: { light: 'bg-blue-400/70 text-blue-900', dark: 'bg-blue-500/40 text-blue-200' },
    Maths: { light: 'bg-purple-400/70 text-purple-900', dark: 'bg-purple-500/40 text-purple-200' },
    Coding: { light: 'bg-green-400/70 text-green-900', dark: 'bg-green-500/40 text-green-200' },
    Other: { light: 'bg-slate-400/70 text-slate-900', dark: 'bg-slate-500/40 text-slate-200' },
  }

  const badgeClass = isDark ? subjectColors[note.subject]?.dark : subjectColors[note.subject]?.light

  const formattedDate = new Date(note.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -8 }}
      transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
      className={`rounded-2xl backdrop-blur-xl p-6 border transition-all cursor-pointer group ${
        isDark
          ? 'bg-white/10 border-white/20 hover:bg-white/15 shadow-2xl'
          : 'bg-white/50 border-white/60 hover:bg-white/60 shadow-xl'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className={`text-lg font-bold mb-3 line-clamp-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {note.title}
          </h3>
          <span className={`inline-block px-4 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${badgeClass}`}>
            {note.subject}
          </span>
        </div>
        <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} className="ml-2">
          <DeleteNoteButton noteId={note.id} onNoteDeleted={onNoteDeleted} />
        </motion.div>
      </div>

      <p className={`text-sm mb-4 line-clamp-3 leading-relaxed ${
        isDark ? 'text-white/70' : 'text-slate-700'
      }`}>
        {note.content}
      </p>

      <p className={`text-xs ${isDark ? 'text-white/40' : 'text-slate-500'}`}>
        {formattedDate}
      </p>
    </motion.div>
  )
}