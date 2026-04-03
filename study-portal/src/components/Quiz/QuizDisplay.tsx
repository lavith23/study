'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { Quiz, Question } from '@/types/features'
import { mockQuizzes } from '@/utils/mockData'

interface QuizDisplayProps {
  quiz?: Quiz
}

export default function QuizDisplay({ quiz = mockQuizzes[0] }: QuizDisplayProps) {
  const { isDark } = useTheme()
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const current = quiz.questions[currentQuestionIdx]
  const totalQuestions = quiz.questions.length

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestionIdx] = answer
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestionIdx < totalQuestions - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1)
    } else {
      setShowResults(true)
    }
  }

  const calculateScore = () => {
    let correct = 0
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correct++
      }
    })
    return Math.round((correct / totalQuestions) * 100)
  }

  if (showResults) {
    const score = calculateScore()
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`rounded-2xl backdrop-blur-xl p-8 border transition-all text-center ${
          isDark
            ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-400/30'
            : 'bg-gradient-to-br from-purple-100/40 to-pink-100/40 border-purple-300/50'
        }`}
      >
        <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Quiz Complete! 🎉
        </h2>

        <div className="mb-6">
          <div className={`text-6xl font-bold mb-2 ${score >= 80 ? 'text-green-400' : score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
            {score}%
          </div>
          <p className={`text-lg ${isDark ? 'text-white/80' : 'text-slate-700'}`}>
            You got {Math.round((score / 100) * totalQuestions)} out of {totalQuestions} correct
          </p>
        </div>

        <div className="space-y-2 mb-6">
          {quiz.questions.map((q, idx) => {
            const isCorrect = selectedAnswers[idx] === q.correctAnswer
            return (
              <div
                key={idx}
                className={`p-3 rounded-lg text-left ${
                  isCorrect
                    ? isDark
                      ? 'bg-green-500/20 border border-green-400/30'
                      : 'bg-green-100/40 border border-green-300/50'
                    : isDark
                      ? 'bg-red-500/20 border border-red-400/30'
                      : 'bg-red-100/40 border border-red-300/50'
                }`}
              >
                <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {isCorrect ? '✅' : '❌'} Q{idx + 1}
                </p>
                <p className={`text-xs ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
                  Your answer: {selectedAnswers[idx] || 'Not answered'}
                </p>
              </div>
            )
          })}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setCurrentQuestionIdx(0)
            setSelectedAnswers([])
            setShowResults(false)
          }}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            isDark
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
          }`}
        >
          Retake Quiz
        </motion.button>
      </motion.div>
    )
  }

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
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            📝 {quiz.title}
          </h3>
          <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
            isDark ? 'bg-purple-500/30 text-purple-200' : 'bg-purple-300/50 text-purple-900'
          }`}>
            Q{currentQuestionIdx + 1}/{totalQuestions}
          </span>
        </div>

        {/* Progress Bar */}
        <div className={`h-2 rounded-full ${isDark ? 'bg-white/10' : 'bg-white/40'}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestionIdx + 1) / totalQuestions) * 100}%` }}
            transition={{ duration: 0.3 }}
            className="h-full rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
          />
        </div>
      </div>

      {/* Question */}
      <motion.div
        key={currentQuestionIdx}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h4 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {current.text}
        </h4>

        {/* Answer Options */}
        <div className="space-y-2 mb-6">
          {current.type === 'mcq' &&
            current.options?.map((option, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswerSelect(option)}
                className={`w-full text-left p-3 rounded-lg font-semibold transition-all ${
                  selectedAnswers[currentQuestionIdx] === option
                    ? isDark
                      ? 'bg-gradient-to-r from-purple-500/40 to-pink-500/40 border border-purple-400/50'
                      : 'bg-gradient-to-r from-purple-300/50 to-pink-300/50 border border-purple-400/70'
                    : isDark
                      ? 'bg-white/10 hover:bg-white/20'
                      : 'bg-white/30 hover:bg-white/50'
                }`}
              >
                {option}
              </motion.button>
            ))}

          {current.type === 'trueFalse' && (
            <div className="flex gap-3">
              {['True', 'False'].map((option) => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswerSelect(option.toLowerCase())}
                  className={`flex-1 p-3 rounded-lg font-bold transition-all ${
                    selectedAnswers[currentQuestionIdx]?.toLowerCase() === option.toLowerCase()
                      ? isDark
                        ? 'bg-gradient-to-r from-purple-500/40 to-pink-500/40 border border-purple-400/50'
                        : 'bg-gradient-to-r from-purple-300/50 to-pink-300/50 border border-purple-400/70'
                      : isDark
                        ? 'bg-white/10 hover:bg-white/20'
                        : 'bg-white/30 hover:bg-white/50'
                  }`}
                >
                  {option}
                </motion.button>
              ))}
            </div>
          )}

          {current.type === 'shortAnswer' && (
            <input
              type="text"
              placeholder="Enter your answer..."
              value={selectedAnswers[currentQuestionIdx] || ''}
              onChange={(e) => handleAnswerSelect(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg transition-all focus:outline-none focus:ring-2 ${
                isDark
                  ? 'bg-white/10 border border-white/20 text-white placeholder-white/50 focus:ring-purple-500'
                  : 'bg-white/30 border border-white/40 text-slate-900 placeholder-slate-600 focus:ring-purple-500'
              }`}
            />
          )}
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCurrentQuestionIdx(Math.max(0, currentQuestionIdx - 1))}
          disabled={currentQuestionIdx === 0}
          className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
            currentQuestionIdx === 0
              ? isDark
                ? 'bg-white/10 text-white/40 cursor-not-allowed'
                : 'bg-white/20 text-slate-400 cursor-not-allowed'
              : isDark
                ? 'bg-white/20 text-white hover:bg-white/30'
                : 'bg-white/40 text-slate-900 hover:bg-white/60'
          }`}
        >
          ← Previous
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          disabled={!selectedAnswers[currentQuestionIdx]}
          className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
            !selectedAnswers[currentQuestionIdx]
              ? isDark
                ? 'bg-white/10 text-white/40 cursor-not-allowed'
                : 'bg-white/20 text-slate-400 cursor-not-allowed'
              : isDark
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
          }`}
        >
          {currentQuestionIdx === totalQuestions - 1 ? 'Submit' : 'Next'} →
        </motion.button>
      </div>
    </motion.div>
  )
}
