// Gamification Types
export interface UserProfile {
  id: string
  name: string
  email: string
  xp: number
  level: number
  streak: number
  totalStudyTime: number // minutes
  badges: Badge[]
  avatar: string
}

export interface Badge {
  id: string
  name: string
  icon: string
  unlockedAt: Date
  description: string
}

// Quiz Types
export interface Quiz {
  id: string
  title: string
  subject: string
  questions: Question[]
  createdAt: Date
  sourceNoteId?: string
}

export interface Question {
  id: string
  text: string
  type: 'mcq' | 'trueFalse' | 'shortAnswer'
  options?: string[]
  correctAnswer: string | string[]
  userAnswer?: string
  explanation?: string
}

export interface QuizResult {
  quizId: string
  score: number
  totalQuestions: number
  timeSpent: number
  completedAt: Date
  weakAreas: string[]
}

// Pomodoro Types
export interface PomodoroSession {
  workDuration: number // minutes
  breakDuration: number // minutes
  sessionsCompleted: number
  totalFocusTime: number // minutes
  isRunning: boolean
  isFocusMode: boolean // full screen
}

// File Upload Types
export interface UploadedFile {
  id: string
  name: string
  type: 'pdf' | 'image'
  url: string
  uploadedAt: Date
  highlights: TextHighlight[]
}

export interface TextHighlight {
  id: string
  text: string
  pageNumber?: number
  aiExplanation?: string
}

// Study Rooms Types
export interface StudyRoom {
  id: string
  name: string
  type: 'silent' | 'discussion'
  createdBy: string
  members: RoomMember[]
  maxMembers: number
  createdAt: Date
  messages: RoomMessage[]
}

export interface RoomMember {
  userId: string
  name: string
  joinedAt: Date
  isActive: boolean
}

export interface RoomMessage {
  id: string
  userId: string
  userName: string
  text: string
  timestamp: Date
}

// Doubt Solver Types
export interface Doubt {
  id: string
  userId: string
  question: string
  subject: string
  createdAt: Date
  answers: Answer[]
  resolved: boolean
}

export interface Answer {
  id: string
  userId: string
  userName: string
  text: string
  upvotes: number
  isMarkedCorrect: boolean
  createdAt: Date
}

// Planner Types
export interface Exam {
  id: string
  name: string
  date: Date
  subject: string
  syllabus: string
  estimatedStudyHours: number
}

export interface StudySchedule {
  date: Date
  topicToStudy: string
  duration: number // hours
  subject: string
}

// Weakness Tracker Types
export interface WeaknessArea {
  subject: string
  topic: string
  failureCount: number
  averageScore: number
  lastAttempt: Date
  suggestedRevision: boolean
}

// Analytics Types
export interface StudyAnalytics {
  totalStudyTime: number
  dailyAverageTime: number
  subjectBreakdown: { subject: string; hours: number }[]
  weeklyTrend: { day: string; hours: number }[]
  performanceTrend: { date: Date; score: number }[]
  mostProductiveTime: string
}

// Notes with AI Types
export interface EnhancedNote extends Note {
  summary?: string
  simpleExplanation?: string
  eliExplanation?: string // Explain Like I'm 5
  language: 'en' | 'hi'
}

export interface Note {
  id: string
  title: string
  subject: string
  content: string
  createdAt: Date
  updatedAt: Date
}
