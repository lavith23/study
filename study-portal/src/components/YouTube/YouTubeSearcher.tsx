'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { MagnifyingGlassIcon, PlayIcon } from '@heroicons/react/24/outline'

interface VideoResult {
  id: string
  title: string
  thumbnail: string
  channel: string
  views: string
}

export default function YouTubeSearcher() {
  const { isDark } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [videos, setVideos] = useState<VideoResult[]>([
    {
      id: 'dQw4w9WgXcQ',
      title: 'Physics - Basic Concepts Explained',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
      channel: 'Physics Academy',
      views: '1.2M',
    },
    {
      id: 'iNtQDRHnUBU',
      title: 'Calculus Fundamentals - Part 1',
      thumbnail: 'https://img.youtube.com/vi/iNtQDRHnUBU/hqdefault.jpg',
      channel: 'Math Tutors Online',
      views: '850K',
    },
    {
      id: '9bZkp7q19f0',
      title: 'Chemistry - Periodic Table Deep Dive',
      thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg',
      channel: 'Science Simplified',
      views: '540K',
    },
  ])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would call YouTube API
    if (searchQuery.trim()) {
      setVideos([
        ...videos.slice(0, 1),
        {
          id: 'search_' + Date.now(),
          title: `Search results for "${searchQuery}"`,
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
          channel: 'YouTube Search',
          views: 'Featured',
        },
      ])
    }
  }

  return (
    <div className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
      isDark
        ? 'bg-white/10 border-white/20 shadow-2xl'
        : 'bg-white/40 border-white/60 shadow-xl'
    }`}>
      <div className="mb-6">
        <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          📺 Study Videos
        </h3>

        <form onSubmit={handleSearch} className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search study videos..."
              className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm border transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                isDark
                  ? 'bg-white/10 border-white/20 text-white placeholder-white/50'
                  : 'bg-white/50 border-white/40 text-slate-900 placeholder-slate-600'
              }`}
            />
            <MagnifyingGlassIcon className="absolute right-3 top-3.5 w-5 h-5 opacity-50" />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Search
          </motion.button>
        </form>
      </div>

      {selectedVideo ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6"
        >
          <div className="mb-4 flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedVideo(null)}
              className={`px-4 py-2 rounded-lg backdrop-blur-sm transition-all ${
                isDark
                  ? 'bg-white/20 hover:bg-white/30 text-white'
                  : 'bg-white/60 hover:bg-white/80 text-slate-900'
              }`}
            >
              ← Back to Videos
            </motion.button>
          </div>
          <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${selectedVideo}`}
              title="Study Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {videos.map((video) => (
            <motion.div
              key={video.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedVideo(video.id)}
              className={`rounded-xl overflow-hidden cursor-pointer transition-all backdrop-blur-sm border ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:bg-white/15'
                  : 'bg-white/30 border-white/40 hover:bg-white/50'
              }`}
            >
              <div className="relative aspect-video bg-black/50">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover opacity-75 hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/20 transition-colors">
                  <PlayIcon className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="p-3">
                <h4 className={`font-semibold text-sm mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {video.title}
                </h4>
                <p className={`text-xs mb-2 ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                  {video.channel}
                </p>
                <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
                  👁️ {video.views}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
