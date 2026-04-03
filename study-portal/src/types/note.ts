export interface Note {
  id: string
  title: string
  subject: string
  content: string
  created_at: string
}

export type Subject = 'Physics' | 'Maths' | 'Coding' | 'Other'