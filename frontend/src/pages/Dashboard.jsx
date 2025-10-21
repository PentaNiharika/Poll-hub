import React, { useState, useEffect } from 'react'
import { useAuth } from '../features/auth/AuthContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import PollCard from '../components/PollCard'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('created')
  const [polls, setPolls] = useState([])
  const [loading, setLoading] = useState(true)

  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    fetchUserData()
  }, [user, navigate])

  const fetchUserData = async () => {
    try {
      const response = await axios.get('/api/auth/me')
      const userData = response.data.user

      // Get all polls to filter user's created/voted/bookmarked polls
      const pollsResponse = await axios.get('/api/polls')
      const allPolls = pollsResponse.data.polls

      // Filter based on user data
      const createdPolls = allPolls.filter(poll => 
        userData.createdPolls.some(createdId => createdId === poll._id)
      )

      const votedPolls = allPolls.filter(poll => 
        userData.votedPolls.some(voted => voted.poll === poll._id)
      )

      const bookmarkedPolls = allPolls.filter(poll => 
        userData.bookmarkedPolls.some(bookmarked => bookmarked.poll === poll._id)
      )

      setPolls({
        created: createdPolls,
        voted: votedPolls,
        bookmarked: bookmarkedPolls
      })
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return null
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const tabs = [
    { id: 'created', label: 'My Polls', count: polls.created?.length || 0 },
    { id: 'voted', label: 'Voted', count: polls.voted?.length || 0 },
    { id: 'bookmarked', label: 'Bookmarked', count: polls.bookmarked?.length || 0 }
  ]

  const currentPolls = polls[activeTab] || []

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome back, {user.username}!
        </h1>
        <p className="text-xl text-gray-600">
          Manage your polls and track your activity
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {tabs.map(tab => (
          <div key={tab.id} className="card p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {tab.count}
            </div>
            <div className="text-gray-600 font-medium">
              {tab.label}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      {currentPolls.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">
            {activeTab === 'created' ? '📝' : activeTab === 'voted' ? '🗳️' : '🔖'}
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            {activeTab === 'created' && 'No polls created yet'}
            {activeTab === 'voted' && 'No polls voted on yet'}
            {activeTab === 'bookmarked' && 'No polls bookmarked yet'}
          </h3>
          <p className="text-gray-500 mb-6">
            {activeTab === 'created' && 'Create your first poll to get started!'}
            {activeTab === 'voted' && 'Start voting on polls to see them here'}
            {activeTab === 'bookmarked' && 'Bookmark polls to save them for later'}
          </p>
          {activeTab === 'created' && (
            <button
              onClick={() => navigate('/create-poll')}
              className="btn-primary"
            >
              Create Your First Poll
            </button>
          )}
          {activeTab !== 'created' && (
            <button
              onClick={() => navigate('/')}
              className="btn-primary"
            >
              Explore Polls
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPolls.map(poll => (
            <PollCard key={poll._id} poll={poll} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard