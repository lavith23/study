'use client'

import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { auth, db } from '@/utils/firebase/config'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  username?: string
}

interface AuthContextType {
  user: User | null
  isLoggedIn: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  session: FirebaseUser | null
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<FirebaseUser | null>(null)
  const [loading, setLoading] = useState(true)

  // Listen for auth state changes on mount
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setSession(firebaseUser)
        try {
          // Fetch user profile from Firestore
          const userDocRef = doc(db, 'users', firebaseUser.uid)
          const userDocSnap = await getDoc(userDocRef)

          if (userDocSnap.exists()) {
            const data = userDocSnap.data()
            setUser({
              id: firebaseUser.uid,
              name: data.full_name || 'User',
              email: firebaseUser.email || '',
              username: data.username,
              avatar: data.avatar_url,
            })
          } else {
            // Fallback if profile doesn't exist
            setUser({
              id: firebaseUser.uid,
              name: firebaseUser.displayName || 'User',
              email: firebaseUser.email || '',
              avatar: firebaseUser.photoURL || undefined,
            })
          }
        } catch (error) {
          console.error('Error fetching user profile:', error)
        }
      } else {
        setSession(null)
        setUser(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user

      setSession(firebaseUser)

      // Fetch user profile from Firestore
      try {
        const userDocRef = doc(db, 'users', firebaseUser.uid)
        const userDocSnap = await getDoc(userDocRef)

        if (userDocSnap.exists()) {
          const data = userDocSnap.data()
          setUser({
            id: firebaseUser.uid,
            name: data.full_name || email.split('@')[0],
            email,
            username: data.username,
            avatar: data.avatar_url,
          })
        }
      } catch (error) {
        console.error('Error fetching user profile:', error)
        setUser({
          id: firebaseUser.uid,
          name: email.split('@')[0],
          email,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        })
      }
    } catch (error: any) {
      throw new Error(error.message || 'Login failed')
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      setUser(null)
      setSession(null)
    } catch (error: any) {
      throw new Error(error.message || 'Logout failed')
    }
  }

  const signup = async (name: string, email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user

      // Generate unique username
      const username = email.split('@')[0] + '_' + Math.random().toString(36).substr(2, 9)

      // Create user profile in Firestore
      await setDoc(doc(db, 'users', firebaseUser.uid), {
        full_name: name,
        username: username,
        avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        email: email,
        created_at: new Date(),
      })

      setSession(firebaseUser)
      setUser({
        id: firebaseUser.uid,
        name,
        email,
        username,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      })
    } catch (error: any) {
      throw new Error(error.message || 'Signup failed')
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout, signup, session, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}