'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { CloudArrowUpIcon, DocumentIcon, TrashIcon } from '@heroicons/react/24/outline'

interface UploadedFile {
  id: string
  name: string
  size: string
  uploadDate: string
  pages?: number
}

export default function PDFUploader({ onFileSelect }: { onFileSelect?: (file: UploadedFile) => void }) {
  const { isDark } = useTheme()
  const [files, setFiles] = useState<UploadedFile[]>([
    {
      id: '1',
      name: 'Physics - Mechanics.pdf',
      size: '2.4 MB',
      uploadDate: '2 days ago',
      pages: 156,
    },
    {
      id: '2',
      name: 'Chemistry - Organic Compounds.pdf',
      size: '1.8 MB',
      uploadDate: '5 days ago',
      pages: 98,
    },
  ])
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFiles = e.dataTransfer.files
    if (droppedFiles && droppedFiles[0]) {
      const file = droppedFiles[0]
      if (file.type === 'application/pdf') {
        const newFile: UploadedFile = {
          id: Date.now().toString(),
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          uploadDate: 'just now',
          pages: Math.floor(Math.random() * 200) + 10,
        }
        setFiles([newFile, ...files])
      }
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files
    if (fileList && fileList[0]) {
      const file = fileList[0]
      if (file.type === 'application/pdf') {
        const newFile: UploadedFile = {
          id: Date.now().toString(),
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          uploadDate: 'just now',
          pages: Math.floor(Math.random() * 200) + 10,
        }
        setFiles([newFile, ...files])
      }
    }
  }

  const removeFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id))
  }

  return (
    <div className={`rounded-2xl backdrop-blur-xl p-6 border transition-all ${
      isDark
        ? 'bg-white/10 border-white/20 shadow-2xl'
        : 'bg-white/40 border-white/60 shadow-xl'
    }`}>
      <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        📄 PDF Selector
      </h3>

      {/* Upload Area */}
      <motion.label
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`block rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-all ${
          dragActive
            ? isDark
              ? 'border-purple-400 bg-purple-500/20'
              : 'border-purple-400 bg-purple-100/50'
            : isDark
            ? 'border-white/20 hover:border-white/40'
            : 'border-white/40 hover:border-white/60'
        }`}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
        />
        <CloudArrowUpIcon className={`w-12 h-12 mx-auto mb-4 ${
          isDark ? 'text-purple-400' : 'text-purple-600'
        }`} />
        <p className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Drag & drop your PDF here
        </p>
        <p className={`text-sm ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
          or click to select files
        </p>
      </motion.label>

      {/* Files List */}
      <div className="mt-6">
        <h4 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          📚 Your Files ({files.length})
        </h4>
        <div className="space-y-2">
          {files.map((file) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center justify-between p-4 rounded-lg backdrop-blur-sm border transition-all ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:bg-white/15'
                  : 'bg-white/30 border-white/40 hover:bg-white/50'
              }`}
            >
              <div className="flex items-center gap-3 flex-1">
                <DocumentIcon className={`w-6 h-6 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
                <div className="flex-1 min-w-0">
                  <p className={`font-medium truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {file.name}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-white/60' : 'text-slate-600'}`}>
                    {file.size} • {file.pages} pages • {file.uploadDate}
                  </p>
                </div>
              </div>
              <motion.button
                onClick={() => removeFile(file.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-lg transition-all ${
                  isDark
                    ? 'hover:bg-red-500/20'
                    : 'hover:bg-red-100/50'
                }`}
              >
                <TrashIcon className={`w-5 h-5 ${isDark ? 'text-red-400' : 'text-red-600'}`} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
