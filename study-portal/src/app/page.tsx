import type { Metadata } from 'next'
import RootApp from './RootApp'
import './globals.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'StudyHub - Professional Study Management',
  description: 'Connect, collaborate, and manage your study materials with friends',
}

export default function Home() {
  return <RootApp />
}
