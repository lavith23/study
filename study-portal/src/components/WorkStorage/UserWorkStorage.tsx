'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { useAuth } from '@/context/AuthContext'
import { db } from '@/utils/firebase/config'
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  orderBy,
} from 'firebase/firestore'
import { TrashIcon, DocumentIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline'

interface WorkItem {
  id: string
  username: string
  title: string
  type: 'note' | 'quiz' | 'summary' | 'study_session'
  content: string
  created_at: Date
  updated_at: Date
  subject: string
  rating?: number
  user_id?: string
}

export default function UserWorkStorage() {
  const { isDark } = useTheme()
  const { user } = useAuth()
  const [works, setWorks] = useState<WorkItem[]>([])
  const [newWork, setNewWork] = useState({ title: '', content: '', type: 'note' as const, subject: 'Physics' })
  const [loading, setLoading] = useState(true)

  // Fetch works from Firestore
  useEffect(() => {
    if (!user?.id) {
      setLoading(false)
      return
    }

    const fetchWorks = async () => {
      try {
        // Fetch user's own works
        const q = query(
          collection(db, 'work_items'),
          where('user_id', '==', user.id),
          orderBy('created_at', 'desc')
        )
        const querySnapshot = await getDocs(q)
        const works: WorkItem[] = []
        querySnapshot.forEach((doc) => {
          works.push({
            id: doc.id,
            ...doc.data(),
            created_at: doc.data().created_at?.toDate?.() || new Date(),
            updated_at: doc.data().updated_at?.toDate?.() || new Date(),
          } as WorkItem)
        })
        setWorks(works)
      } catch (error) {
        console.error('Error fetching works:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchWorks()
  }, [user?.id])

  const addWork = async () => {
    if (!user?.id || !newWork.title.trim()) return

    try {
      await addDoc(collection(db, 'work_items'), {
        user_id: user.id,
        username: user.username || user.name,
        title: newWork.title,
        content: newWork.content,
        type: newWork.type,
        subject: newWork.subject,
        rating: 5,
        created_at: new Date(),
        updated_at: new Date(),
      })

      // Refresh the list
      const q = query(
        collection(db, 'work_items'),
        where('user_id', '==', user.id),
        orderBy('created_at', 'desc')
      )
      const querySnapshot = await getDocs(q)
      const works: WorkItem[] = []
      querySnapshot.forEach((doc) => {
        works.push({
          id: doc.id,
          ...doc.data(),
          created_at: doc.data().created_at?.toDate?.() || new Date(),
          updated_at: doc.data().updated_at?.toDate?.() || new Date(),
        } as WorkItem)
      })
      setWorks(works)
      setNewWork({ title: '', content: '', type: 'note', subject: 'Physics' })
    } catch (error) {
      console.error('Error adding work:', error)
    }
  }

  const deleteWork = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'work_items', id))
      setWorks(works.filter((w) => w.id !== id))
    } catch (error) {
      console.error('Error deleting work:', error)
    }
  }

  const userWorks = works.filter((w) => w.user_id === user?.id)
  const sharedWorks: WorkItem[] = [] // Can add shared work logic later

  const typeColors: Record<string, string> = {
    note: isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-100 text-blue-700',
    quiz: isDark ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-100 text-purple-700',
    summary: isDark ? 'bg-green-500/20 text-green-300' : 'bg-green-100 text-green-700',
    study_session: isDark ? 'bg-orange-500/20 text-orange-300' : 'bg-orange-100 text-orange-700',
  }

  const typeIcons: Record<string, string> = {
    note: '📝',
    quiz: '❓',
    summary: '📋',
    study_session: '⏱️',
  }

  const WorkCard = ({ work, isOwn }: { work: WorkItem; isOwn: boolean }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg backdrop-blur-sm p-4 border transition-all ${
        isDark
          ? 'bg-white/5 border-white/10 hover:bg-white/15'
          : 'bg-white/30 border-white/40 hover:bg-white/50'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <span className="text-2xl mt-1">{typeIcons[work.type]}</span>
          <div className="flex-1 min-w-0">
            <h4 className={`font-semibold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {work.title}
            </h4>
            <div className="flex items-center gap-2 mt-1">
              <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${typeColors[work.type]}`}>
                {work.type.replace(/_/g, ' ')}
              </span>
              <span className={`text-xs px-2 py-1 rounded ${
                isDark ? 'bg-white/10 text-white/70' : 'bg-white/40 text-slate-700'
              }`}>
                {work.subject}
              </span>
            </div>
          </div>
        </div>

        {isOwn && (
          <motion.button
            onClick={() => deleteWork(work.id)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`p-2 rounded transition-all ${
              isDark
                ? 'hover:bg-red-500/20'
                : 'hover:bg-red-100/50'
            }`}
          >
            <TrashIcon className={`w-4 h-4 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
          </motion.button>
        )}
      </div>

      <p className={`text-sm mb-3 line-clamp-2 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
        {work.content}
      </p>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <UserIcon className="w-3 h-3 opacity-50" />
            <span className={isDark ? 'text-white/50' : 'text-slate-500'}>
              {work.username}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="w-3 h-3 opacity-50" />
            <span className={isDark ? 'text-white/50' : 'text-slate-500'}>
              {work.updated_at.toLocaleDateString?.() || new Date().toLocaleDateString()}
            </span>
          </div>
        </div>

        {work.rating && (
          <div className="flex gap-1">
            {Array.from({ length: work.rating }).map((_, i) => (
              <span key={i}>⭐</span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )

  if (loading) {
    return (
      <div className={`rounded-2xl backdrop-blur-xl p-6 border ${
        isDark ? 'bg-white/10 border-white/20' : 'bg-white/40 border-white/60'
      }`}>
        <p className={isDark ? 'text-white/50' : 'text-slate-500'}>Loading your work...</p>
      </div>
    )
  }

  return (
    <div className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
      isDark
        ? 'bg-white/10 border-white/20 shadow-2xl'
        : 'bg-white/40 border-white/60 shadow-xl'
    }`}>
      <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        📚 Work History
      </h3>

      {/* Add New Work */}
      <div className={`rounded-lg backdrop-blur-sm p-4 border mb-6 ${
        isDark
          ? 'bg-white/5 border-white/10'
          : 'bg-white/30 border-white/40'
      }`}>
        <h4 className={`font-semibold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          ➕ Add New Work
        </h4>
        <input
          type="text"
          placeholder="Title"
          value={newWork.title}
          onChange={(e) => setNewWork({ ...newWork, title: e.target.value })}
          className={`w-full px-3 py-2 rounded mb-2 backdrop-blur-sm border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
            isDark
              ? 'bg-white/10 border-white/20 text-white placeholder-white/50'
              : 'bg-white/50 border-white/40 text-slate-900 placeholder-slate-600'
          }`}
        />
        <textarea
          placeholder="Content"
          value={newWork.content}
          onChange={(e) => setNewWork({ ...newWork, content: e.target.value })}
          rows={3}
          className={`w-full px-3 py-2 rounded mb-2 backdrop-blur-sm border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
            isDark
              ? 'bg-white/10 border-white/20 text-white placeholder-white/50'
              : 'bg-white/50 border-white/40 text-slate-900 placeholder-slate-600'
          }`}
        />
        <div className="flex gap-2">
          <select
            value={newWork.type}
            onChange={(e) => setNewWork({ ...newWork, type: e.target.value as any })}
            className={`flex-1 px-3 py-2 rounded backdrop-blur-sm border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              isDark
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-white/50 border-white/40 text-slate-900'
            }`}
          >
            <option value="note">Note</option>
            <option value="quiz">Quiz</option>
            <option value="summary">Summary</option>
            <option value="study_session">Study Session</option>
          </select>
          <select
            value={newWork.subject}
            onChange={(e) => setNewWork({ ...newWork, subject: e.target.value })}
            className={`flex-1 px-3 py-2 rounded backdrop-blur-sm border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              isDark
                ? 'bg-white/10 border-white/20 text-white'
                : 'bg-white/50 border-white/40 text-slate-900'
            }`}
          >
            <option value="Physics">Physics</option>
            <option value="Maths">Maths</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Coding">Coding</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addWork}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded font-semibold hover:from-purple-600 hover:to-pink-600"
          >
            Save
          </motion.button>
        </div>
      </div>

      {/* My Work */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <UserIcon className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
          <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            My Work ({userWorks.length})
          </h4>
        </div>
        <div className="grid gap-3">
          {userWorks.length > 0 ? (
            userWorks.map((work) => <WorkCard key={work.id} work={work} isOwn={true} />)
          ) : (
            <p className={`text-center py-8 ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
              No work saved yet. Start studying! 📖
            </p>
          )}
        </div>
      </div>

      {/* Shared Work */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <DocumentIcon className={`w-5 h-5 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
          <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Shared Work ({sharedWorks.length})
          </h4>
        </div>
        <div className="grid gap-3">
          {sharedWorks.length > 0 ? (
            sharedWorks.map((work) => <WorkCard key={work.id} work={work} isOwn={false} />)
          ) : (
            <p className={`text-center py-8 ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
              No shared work available
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
