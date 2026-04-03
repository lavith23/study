'use client'

import { Note, Subject } from '@/types/note'
import NoteCard from './NoteCard'
import { motion } from 'framer-motion'

interface NoteGridProps {
  notes: Note[]
  onNoteDeleted: () => void
  searchQuery: string
  selectedSubject: Subject | 'All'
}

export default function NoteGrid({
  notes,
  onNoteDeleted,
  searchQuery,
  selectedSubject,
}: NoteGridProps) {
  const filteredNotes = notes.filter((note) => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSubject = selectedSubject === 'All' || note.subject === selectedSubject

    return matchesSearch && matchesSubject
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  }

  if (filteredNotes.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-slate-500 text-lg">No notes found. Create one to get started!</p>
      </div>
    )
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {filteredNotes.map((note) => (
        <motion.div key={note.id} variants={itemVariants}>
          <NoteCard note={note} onNoteDeleted={onNoteDeleted} />
        </motion.div>
      ))}
    </motion.div>
  )
}