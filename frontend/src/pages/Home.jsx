import React, { useState, useEffect } from 'react'
import axios from 'axios'
import PollCard from '../components/PollCard'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

const Home = () => {
  const [polls, setPolls] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredPolls, setFilteredPolls] = useState([])

  useEffect(() => {
    fetchPolls()
  }, [])

  useEffect(() => {
    const filtered = polls.filter(poll =>
      poll.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      poll.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      poll.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    setFilteredPolls(filtered)
  }, [polls, searchTerm])

  const fetchPolls = async () => {
    try {
      const response = await axios.get('/api/polls')
      setPolls(response.data.polls)
    } catch (error) {
      console.error('Error fetching polls:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Welcome to <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">PollApp</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Create polls, gather opinions, and make data-driven decisions
        </p>

        {/* Search Bar */}
        <div className="max-w-md mx-auto relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search polls..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Polls Grid */}
      {filteredPolls.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            {searchTerm ? 'No polls found' : 'No polls available'}
          </h3>
          <p className="text-gray-500">
            {searchTerm 
              ? 'Try adjusting your search terms'
              : 'Be the first to create a poll!'
            }
          </p>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              {searchTerm ? `Search Results (${filteredPolls.length})` : 'Latest Polls'}
            </h2>
            <div className="text-sm text-gray-500">
              {filteredPolls.length} poll{filteredPolls.length !== 1 ? 's' : ''} found
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPolls.map(poll => (
              <PollCard key={poll._id} poll={poll} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Home