'use client'

import { useState } from 'react'
import { TrashIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

interface DeleteNoteButtonProps {
  noteId: string
  onNoteDeleted: () => void
}

export default function DeleteNoteButton({ noteId, onNoteDeleted }: DeleteNoteButtonProps) {
  const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this note?')) return

    setLoading(true)
    try {
      // Note: Database integration moved to UserWorkStorage component
      // This is a legacy component - using Firebase auth + Firestore now
      onNoteDeleted()
    } catch (err) {
      console.error('Failed to delete note:', err)
      alert('Failed to delete note')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleDelete}
      disabled={loading}
      className="text-slate-400 hover:text-red-500 transition-colors disabled:opacity-50"
      aria-label="Delete note"
    >
      <TrashIcon className="w-5 h-5" />
    </motion.button>
  )
}