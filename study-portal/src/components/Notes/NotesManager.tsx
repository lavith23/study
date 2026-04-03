'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { EnhancedNote } from '@/types/features'
import { SparklesIcon } from '@heroicons/react/24/outline'

interface NotesManagerProps {
  notes?: EnhancedNote[]
}

const mockNotes: EnhancedNote[] = [
  {
    id: '1',
    title: 'Newtons First Law',
    subject: 'Physics',
    content: 'An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force.',
    language: 'en',
    summary: 'Objects maintain their state unless forced to change.',
    simpleExplanation: 'Things don\'t stop or start moving by themselves. You need a push or pull to change their motion.',
    eliExplanation: 'Imagine a toy car - it keeps going until you stop it with your hand!',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export default function NotesManager({ notes = mockNotes }: NotesManagerProps) {
  const { isDark } = useTheme()
  const [selectedNote, setSelectedNote] = useState<EnhancedNote | null>(notes[0] || null)
  const [language, setLanguage] = useState<'en' | 'hi'>('en')
  const [activeExplanation, setActiveExplanation] = useState<'simple' | 'eli5'>('simple')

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
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          📝 AI Study Notes
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
              language === 'en'
                ? isDark
                  ? 'bg-purple-500/40 text-purple-200'
                  : 'bg-purple-300/50 text-purple-900'
                : isDark
                  ? 'bg-white/10 text-white/60'
                  : 'bg-white/30 text-slate-700'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
              language === 'hi'
                ? isDark
                  ? 'bg-purple-500/40 text-purple-200'
                  : 'bg-purple-300/50 text-purple-900'
                : isDark
                  ? 'bg-white/10 text-white/60'
                  : 'bg-white/30 text-slate-700'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Notes List */}
        <div className="md:col-span-1 space-y-2 max-h-96 overflow-y-auto">
          {notes.map((note, idx) => (
            <motion.button
              key={note.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedNote(note)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                selectedNote?.id === note.id
                  ? isDark
                    ? 'bg-gradient-to-r from-purple-500/40 to-pink-500/40 border border-purple-400/50'
                    : 'bg-gradient-to-r from-purple-300/50 to-pink-300/50 border border-purple-400/70'
                  : isDark
                    ? 'bg-white/10 hover:bg-white/20'
                    : 'bg-white/30 hover:bg-white/50'
              }`}
            >
              <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {note.title}
              </p>
              <p className={`text-xs ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                {note.subject}
              </p>
            </motion.button>
          ))}
        </div>

        {/* Note Details */}
        {selectedNote && (
          <motion.div
            key={selectedNote.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:col-span-2 space-y-4"
          >
            {/* Original Note */}
            <div
              className={`rounded-lg backdrop-blur-sm p-4 border ${
                isDark
                  ? 'bg-white/10 border-white/20'
                  : 'bg-white/30 border-white/40'
              }`}
            >
              <h4 className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                📖 Original Content
              </h4>
              <p className={`text-sm ${isDark ? 'text-white/80' : 'text-slate-800'}`}>
                {selectedNote.content}
              </p>
            </div>

            {/* AI Explanations */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveExplanation('simple')}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                    activeExplanation === 'simple'
                      ? isDark
                        ? 'bg-blue-500/40 text-blue-200'
                        : 'bg-blue-300/50 text-blue-900'
                      : isDark
                        ? 'bg-white/10 text-white/60 hover:bg-white/20'
                        : 'bg-white/30 text-slate-700 hover:bg-white/50'
                  }`}
                >
                  <SparklesIcon className="w-4 h-4" />
                  Explain Simply
                </button>
                <button
                  onClick={() => setActiveExplanation('eli5')}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                    activeExplanation === 'eli5'
                      ? isDark
                        ? 'bg-green-500/40 text-green-200'
                        : 'bg-green-300/50 text-green-900'
                      : isDark
                        ? 'bg-white/10 text-white/60 hover:bg-white/20'
                        : 'bg-white/30 text-slate-700 hover:bg-white/50'
                  }`}
                >
                  <SparklesIcon className="w-4 h-4" />
                  ELI5
                </button>
              </div>

              <motion.div
                key={activeExplanation}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-lg backdrop-blur-sm p-4 border ${
                  isDark
                    ? 'bg-white/10 border-white/20'
                    : 'bg-white/30 border-white/40'
                }`}
              >
                <h4 className={`font-bold mb-2 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  <SparklesIcon className="w-5 h-5" />
                  {activeExplanation === 'simple' ? 'Simple Explanation' : 'Explain Like I\'m 5'}
                </h4>
                <p className={`text-sm ${isDark ? 'text-white/80' : 'text-slate-800'}`}>
                  {activeExplanation === 'simple' ? selectedNote.simpleExplanation : selectedNote.eliExplanation}
                </p>
              </motion.div>
            </div>

            {/* Summary */}
            {selectedNote.summary && (
              <div
                className={`rounded-lg backdrop-blur-sm p-4 border ${
                  isDark
                    ? 'bg-yellow-500/20 border-yellow-400/30'
                    : 'bg-yellow-100/40 border-yellow-300/50'
                }`}
              >
                <h4 className={`font-bold mb-2 ${isDark ? 'text-yellow-200' : 'text-yellow-900'}`}>
                  ✨ AI Summary
                </h4>
                <p className={`text-sm ${isDark ? 'text-yellow-100/90' : 'text-yellow-900'}`}>
                  {selectedNote.summary}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
