'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
  const { login, signup } = useAuth()
  const { isDark, toggle } = useTheme()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSignup) {
      await signup(name, email, password)
    } else {
      await login(email, password)
    }
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        isDark
          ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'
          : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
      }`}
    >
      {/* Theme Toggle */}
      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute top-8 right-8 p-3 rounded-full backdrop-blur-md transition-all ${
          isDark
            ? 'bg-white/10 hover:bg-white/20 text-white'
            : 'bg-black/10 hover:bg-black/20 text-black'
        }`}
      >
        {isDark ? <SunIcon className="w-6 h-6" /> : <MoonIcon className="w-6 h-6" />}
      </motion.button>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-md mx-4 p-8 rounded-3xl backdrop-blur-xl transition-all ${
          isDark
            ? 'bg-white/10 border border-white/20 shadow-2xl'
            : 'bg-white/40 border border-white/60 shadow-xl'
        }`}
      >
        {/* Logo/Title */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            StudyHub
          </h1>
          <p className={`${isDark ? 'text-white/60' : 'text-slate-600'}`}>
            {isSignup ? 'Create your account' : 'Welcome back'}
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm transition-all ${
                  isDark
                    ? 'bg-white/10 border border-white/20 text-white placeholder-white/50 focus:bg-white/20'
                    : 'bg-white/50 border border-white/40 text-slate-900 placeholder-slate-600 focus:bg-white/70'
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                required
              />
            </motion.div>
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm transition-all ${
              isDark
                ? 'bg-white/10 border border-white/20 text-white placeholder-white/50 focus:bg-white/20'
                : 'bg-white/50 border border-white/40 text-slate-900 placeholder-slate-600 focus:bg-white/70'
            } focus:outline-none focus:ring-2 focus:ring-purple-500`}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm transition-all ${
              isDark
                ? 'bg-white/10 border border-white/20 text-white placeholder-white/50 focus:bg-white/20'
                : 'bg-white/50 border border-white/40 text-slate-900 placeholder-slate-600 focus:bg-white/70'
            } focus:outline-none focus:ring-2 focus:ring-purple-500`}
            required
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
          >
            {isSignup ? 'Create Account' : 'Sign In'}
          </motion.button>
        </form>

        <motion.button
          onClick={() => setIsSignup(!isSignup)}
          className={`w-full mt-4 py-2 text-sm font-medium transition-colors ${
            isDark ? 'text-white/60 hover:text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {isSignup ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
        </motion.button>
      </motion.div>
    </div>
  )
}