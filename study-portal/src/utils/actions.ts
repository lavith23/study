import { Note } from '@/types/note'

export async function getNotes(): Promise<Note[]> {
  try {
    // Note: Database integration moved to UserWorkStorage component
    // This is a legacy function - using Firebase auth + Firestore now
    return []
  } catch (error) {
    console.error('Error in getNotes:', error)
    return []
  }
}