import { UserProfile, Badge, QuizResult, StudySchedule, WeaknessArea, StudyAnalytics } from '@/types/features'

export const mockUserProfile: UserProfile = {
  id: '1',
  name: 'Student Name',
  email: 'student@example.com',
  xp: 2450,
  level: 12,
  streak: 7,
  totalStudyTime: 1240, // minutes
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=StudyBuddy',
  badges: [
    { id: '1', name: 'First Step', icon: '🎯', unlockedAt: new Date('2024-01-01'), description: 'Complete first study session' },
    { id: '2', name: 'Week Warrior', icon: '⚔️', unlockedAt: new Date('2024-01-07'), description: '7-day streak' },
    { id: '3', name: 'Quiz Master', icon: '🧠', unlockedAt: new Date('2024-01-15'), description: 'Score 100% on 3 quizzes' },
    { id: '4', name: 'Night Owl', icon: '🦉', unlockedAt: new Date('2024-01-20'), description: 'Study after 10 PM' },
    { id: '5', name: 'Pomodoro Pro', icon: '🍅', unlockedAt: new Date('2024-02-01'), description: 'Complete 50 pomodoros' },
  ],
}

export const mockDailyGoals = [
  { id: '1', title: 'Study Physics', targetMinutes: 60, completedMinutes: 45, subject: 'Physics' },
  { id: '2', title: 'Practice Math', targetMinutes: 45, completedMinutes: 45, subject: 'Maths' },
  { id: '3', title: 'Code Review', targetMinutes: 30, completedMinutes: 15, subject: 'Coding' },
  { id: '4', title: 'Reading', targetMinutes: 20, completedMinutes: 0, subject: 'Other' },
]

export const mockQuizzes = [
  {
    id: '1',
    title: 'Newton\'s Laws',
    subject: 'Physics',
    createdAt: new Date(),
    questions: [
      {
        id: 'q1',
        text: 'What is the SI unit of Force?',
        type: 'mcq' as const,
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        correctAnswer: 'Newton',
        explanation: 'Newton (N) is the SI unit of force, named after Isaac Newton.',
      },
      {
        id: 'q2',
        text: 'Newtons First Law states that an object at rest stays at rest.',
        type: 'trueFalse' as const,
        correctAnswer: 'true',
        explanation: 'True - This is the Law of Inertia.',
      },
    ],
  },
  {
    id: '2',
    title: 'Algebra Basics',
    subject: 'Maths',
    createdAt: new Date(),
    questions: [
      {
        id: 'q3',
        text: 'Solve: 2x + 5 = 13',
        type: 'shortAnswer' as const,
        correctAnswer: '4',
        explanation: 'Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4',
      },
    ],
  },
]

export const mockQuizResults: QuizResult[] = [
  {
    quizId: '1',
    score: 90,
    totalQuestions: 10,
    timeSpent: 15,
    completedAt: new Date('2024-02-20'),
    weakAreas: ['Angular momentum'],
  },
  {
    quizId: '2',
    score: 75,
    totalQuestions: 8,
    timeSpent: 12,
    completedAt: new Date('2024-02-19'),
    weakAreas: ['Quadratic equations'],
  },
  {
    quizId: '1',
    score: 85,
    totalQuestions: 10,
    timeSpent: 18,
    completedAt: new Date('2024-02-18'),
    weakAreas: ['Energy conservation'],
  },
]

export const mockStudySchedule: StudySchedule[] = [
  { date: new Date(), topicToStudy: 'Vectors and Scalars', duration: 2, subject: 'Physics' },
  { date: new Date(Date.now() + 86400000), topicToStudy: 'Trigonometry', duration: 1.5, subject: 'Maths' },
  { date: new Date(Date.now() + 172800000), topicToStudy: 'React Hooks', duration: 2, subject: 'Coding' },
  { date: new Date(Date.now() + 259200000), topicToStudy: 'Quantum Mechanics', duration: 2.5, subject: 'Physics' },
]

export const mockWeaknessAreas: WeaknessArea[] = [
  { subject: 'Physics', topic: 'Thermodynamics', failureCount: 3, averageScore: 45, lastAttempt: new Date('2024-02-15'), suggestedRevision: true },
  { subject: 'Maths', topic: 'Integration', failureCount: 2, averageScore: 60, lastAttempt: new Date('2024-02-18'), suggestedRevision: true },
  { subject: 'Physics', topic: 'Electromagnetism', failureCount: 4, averageScore: 40, lastAttempt: new Date('2024-02-20'), suggestedRevision: true },
  { subject: 'Maths', topic: 'Differential Equations', failureCount: 1, averageScore: 70, lastAttempt: new Date('2024-02-19'), suggestedRevision: false },
]

export const mockAnalytics: StudyAnalytics = {
  totalStudyTime: 1240,
  dailyAverageTime: 177,
  subjectBreakdown: [
    { subject: 'Physics', hours: 18 },
    { subject: 'Maths', hours: 12 },
    { subject: 'Coding', hours: 8 },
    { subject: 'Other', hours: 2 },
  ],
  weeklyTrend: [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3 },
    { day: 'Wed', hours: 2 },
    { day: 'Thu', hours: 3.5 },
    { day: 'Fri', hours: 2.5 },
    { day: 'Sat', hours: 4 },
    { day: 'Sun', hours: 2 },
  ],
  performanceTrend: [
    { date: new Date('2024-02-10'), score: 65 },
    { date: new Date('2024-02-12'), score: 70 },
    { date: new Date('2024-02-14'), score: 75 },
    { date: new Date('2024-02-16'), score: 72 },
    { date: new Date('2024-02-18'), score: 80 },
    { date: new Date('2024-02-20'), score: 85 },
  ],
  mostProductiveTime: '6 AM - 8 AM',
}

export const motivationTips = [
  '🎯 Stay focused! You\'re doing great!',
  '💪 Every minute of study counts towards your goals!',
  '🚀 You\'re one step closer to mastering this topic!',
  '⭐ Consistency is key - keep up the streak!',
  '🧠 Your brain absorbs information better when you take breaks!',
  '🏆 You\'ve already come so far - don\'t give up now!',
  '⚡ Challenge yourself with harder questions!',
  '🎓 Knowledge is power - invest in yourself!',
  '🔥 Your dedication will pay off soon!',
  '💎 Quality over quantity - focus on understanding!',
]

export const focusSounds = [
  { id: 'rain', name: '🌧️ Rain', url: 'https://assets.mixkit.co/active_storage/sfx/2403/2403-preview.mp3' },
  { id: 'forest', name: '🌲 Forest', url: 'https://assets.mixkit.co/active_storage/sfx/2407/2407-preview.mp3' },
  { id: 'ocean', name: '🌊 Ocean Waves', url: 'https://assets.mixkit.co/active_storage/sfx/2409/2409-preview.mp3' },
  { id: 'coffee', name: '☕ Coffee Shop', url: 'https://assets.mixkit.co/active_storage/sfx/2412/2412-preview.mp3' },
]

export const motivationalAvatarPhrases = {
  success: [
    'Awesome work! 🎉',
    'You\'ve got this! 💪',
    'Keep it up! ⭐',
  ],
  struggle: [
    'Take it slow, you\'ll get there! 🌱',
    'Every mistake is a learning opportunity! 📚',
    'Don\'t give up! 💪',
  ],
  break: [
    'Time for a break! ☕',
    'Great session! Rest well! 😴',
    'You deserve this break! 🎉',
  ],
  start: [
    'Let\'s do this! 🚀',
    'Focus time! 🎯',
    'You got this! 💯',
  ],
}
