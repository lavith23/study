'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'
import { useAuth } from '@/context/AuthContext'
import { db } from '@/utils/firebase/config'
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc,
} from 'firebase/firestore'
import { UserPlusIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface Friend {
  id: string
  username: string
  isOnline: boolean
}

interface FriendRequest {
  id: string
  from_user_id: string
  from_username: string
}

export default function FriendsSidebar() {
  const { isDark } = useTheme()
  const { user } = useAuth()
  const [friends, setFriends] = useState<Friend[]>([])
  const [requests, setRequests] = useState<FriendRequest[]>([])
  const [newFriendEmail, setNewFriendEmail] = useState('')
  const [loading, setLoading] = useState(true)

  // Fetch friends and requests on mount
  useEffect(() => {
    if (!user?.id) {
      setLoading(false)
      return
    }

    const fetchFriendsData = async () => {
      try {
        // Fetch friend requests
        const requestsQuery = query(
          collection(db, 'friend_requests'),
          where('to_user_id', '==', user.id),
          where('status', '==', 'pending')
        )
        const requestsSnapshot = await getDocs(requestsQuery)
        const requestsList: FriendRequest[] = []
        
        for (const requestDoc of requestsSnapshot.docs) {
          const data = requestDoc.data()
          // Fetch sender's username
          const senderDoc = await getDocs(
            query(collection(db, 'users'), where('__name__', '==', data.from_user_id))
          )
          const senderName = senderDoc.docs[0]?.data().username || 'Unknown User'
          
          requestsList.push({
            id: requestDoc.id,
            from_user_id: data.from_user_id,
            from_username: senderName,
          })
        }
        setRequests(requestsList)

        // Fetch friends list
        const friendsQuery = query(
          collection(db, 'friends'),
          where('user_id_1', '==', user.id)
        )
        const friendsSnapshot = await getDocs(friendsQuery)
        const friendsList: Friend[] = []

        for (const friendDoc of friendsSnapshot.docs) {
          const data = friendDoc.data()
          // Fetch friend's username
          const friendUserDoc = await getDocs(
            query(collection(db, 'users'), where('__name__', '==', data.user_id_2))
          )
          const friendname = friendUserDoc.docs[0]?.data().username || 'Unknown User'
          
          friendsList.push({
            id: data.user_id_2,
            username: friendname,
            isOnline: Math.random() > 0.3, // Simulated online status
          })
        }
        setFriends(friendsList)
      } catch (error) {
        console.error('Error fetching friends:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFriendsData()
  }, [user?.id])

  const acceptRequest = async (requestId: string) => {
    try {
      const request = requests.find((r) => r.id === requestId)
      if (!request || !user?.id) return

      // Add to friends collection
      await addDoc(collection(db, 'friends'), {
        user_id_1: request.from_user_id,
        user_id_2: user.id,
      })

      // Update request status
      await updateDoc(doc(db, 'friend_requests', requestId), { status: 'accepted' })

      setRequests(requests.filter((r) => r.id !== requestId))
      setFriends([
        ...friends,
        { id: request.from_user_id, username: request.from_username, isOnline: true },
      ])
    } catch (error) {
      console.error('Error accepting request:', error)
    }
  }

  const rejectRequest = async (requestId: string) => {
    try {
      await updateDoc(doc(db, 'friend_requests', requestId), { status: 'rejected' })
      setRequests(requests.filter((r) => r.id !== requestId))
    } catch (error) {
      console.error('Error rejecting request:', error)
    }
  }

  const sendFriendRequest = async () => {
    if (!newFriendEmail.trim() || !user?.id) return

    try {
      // Find user by email in Firestore
      const usersQuery = query(
        collection(db, 'users'),
        where('email', '==', newFriendEmail)
      )
      const querySnapshot = await getDocs(usersQuery)

      if (!querySnapshot.empty) {
        const targetUser = querySnapshot.docs[0]
        await addDoc(collection(db, 'friend_requests'), {
          from_user_id: user.id,
          to_user_id: targetUser.id,
          status: 'pending',
          created_at: new Date(),
        })
        setNewFriendEmail('')
        alert('Friend request sent!')
      } else {
        alert('User not found')
      }
    } catch (error) {
      console.error('Error sending request:', error)
      alert('Error sending friend request')
    }
  }

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className={`hidden lg:flex flex-col w-64 h-screen backdrop-blur-xl border-r transition-all ${
        isDark
          ? 'bg-slate-900/80 border-white/10'
          : 'bg-white/40 border-white/60'
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
          👥 Friends
        </h2>
      </div>

      {/* Add Friend */}
      <div className="p-4 border-b border-white/10">
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Friend email"
            value={newFriendEmail}
            onChange={(e) => setNewFriendEmail(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendFriendRequest()}
            className={`flex-1 px-3 py-2 rounded text-sm backdrop-blur-sm border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              isDark
                ? 'bg-white/10 border-white/20 text-white placeholder-white/50'
                : 'bg-white/50 border-white/40 text-slate-900 placeholder-slate-600'
            }`}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sendFriendRequest}
            className="p-2 rounded bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
          >
            <UserPlusIcon className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Friend Requests */}
      {requests.length > 0 && (
        <div className="p-4 border-b border-white/10">
          <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
            Friend Requests ({requests.length})
          </p>
          <div className="space-y-2">
            {requests.map((req) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`flex items-center justify-between p-2 rounded backdrop-blur-sm ${
                  isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-white/30 hover:bg-white/50'
                }`}
              >
                <p className={`text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {req.from_username}
                </p>
                <div className="flex gap-1">
                  <button
                    onClick={() => acceptRequest(req.id)}
                    className="p-1 hover:bg-green-500/20 rounded"
                  >
                    <CheckIcon className="w-4 h-4 text-green-400" />
                  </button>
                  <button
                    onClick={() => rejectRequest(req.id)}
                    className="p-1 hover:bg-red-500/20 rounded"
                  >
                    <XMarkIcon className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Friends List */}
      <div className="flex-1 overflow-y-auto p-4">
        <p className={`text-sm font-semibold mb-2 ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
          Friends ({friends.length})
        </p>
        <div className="space-y-2">
          {friends.map((friend) => (
            <motion.div
              key={friend.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-all ${
                isDark
                  ? 'hover:bg-white/10'
                  : 'hover:bg-white/50'
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${friend.isOnline ? 'bg-green-400' : 'bg-gray-400'}`} />
              <span className={`text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {friend.username}
              </span>
            </motion.div>
          ))}
          {friends.length === 0 && !loading && (
            <p className={`text-xs text-center py-4 ${isDark ? 'text-white/50' : 'text-slate-500'}`}>
              No friends yet. Add some! 👋
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
