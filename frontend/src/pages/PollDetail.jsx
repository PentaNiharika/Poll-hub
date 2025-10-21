import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthContext'
import axios from 'axios'
import { ClockIcon, UserIcon, ChartBarIcon, BookmarkIcon } from '@heroicons/react/24/outline'
import { BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid'

const PollDetail = () => {
  const [poll, setPoll] = useState(null)
  const [loading, setLoading] = useState(true)
  const [voting, setVoting] = useState(false)
  const [selectedOption, setSelectedOption] = useState(null)
  const [hasVoted, setHasVoted] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [error, setError] = useState('')

  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchPoll()
  }, [id])

  const fetchPoll = async () => {
    try {
      const response = await axios.get(`/api/polls/${id}`)
      setPoll(response.data.poll)

      if (user) {
        // Check if user has already voted
        const userHasVoted = response.data.poll.options.some(option =>
          option.voters.some(voter => voter.user === user.id)
        )
        setHasVoted(userHasVoted)
      }
    } catch (error) {
      setError('Error loading poll')
      console.error('Error fetching poll:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    if (selectedOption === null) {
      setError('Please select an option')
      return
    }

    setVoting(true)
    setError('')

    try {
      const response = await axios.post(`/api/polls/${id}/vote`, {
        optionIndex: selectedOption
      })
      setPoll(response.data.poll)
      setHasVoted(true)
    } catch (error) {
      setError(error.response?.data?.message || 'Error voting on poll')
    } finally {
      setVoting(false)
    }
  }

  const handleBookmark = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    try {
      const response = await axios.post(`/api/polls/${id}/bookmark`)
      setIsBookmarked(response.data.bookmarked)
    } catch (error) {
      console.error('Error bookmarking poll:', error)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!poll) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Poll not found</h2>
        <button onClick={() => navigate('/')} className="btn-primary">
          Go Back Home
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {poll.title}
            </h1>
            {poll.description && (
              <p className="text-gray-600 text-lg mb-6">
                {poll.description}
              </p>
            )}
          </div>

          {user && (
            <button
              onClick={handleBookmark}
              className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark poll'}
            >
              {isBookmarked ? (
                <BookmarkSolidIcon className="w-6 h-6" />
              ) : (
                <BookmarkIcon className="w-6 h-6" />
              )}
            </button>
          )}
        </div>

        {/* Poll Info */}
        <div className="flex items-center space-x-6 text-sm text-gray-500 mb-8">
          <div className="flex items-center space-x-1">
            <UserIcon className="w-4 h-4" />
            <span>Created by {poll.creator.username}</span>
          </div>
          <div className="flex items-center space-x-1">
            <ClockIcon className="w-4 h-4" />
            <span>{formatDate(poll.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <ChartBarIcon className="w-4 h-4" />
            <span>{poll.totalVotes} total votes</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Voting Section */}
        <div className="space-y-4 mb-8">
          {poll.options.map((option, index) => {
            const percentage = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0
            const isSelected = selectedOption === index

            return (
              <div
                key={index}
                className={`border-2 rounded-lg p-4 transition-all duration-200 cursor-pointer ${
                  hasVoted
                    ? 'cursor-default'
                    : isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => !hasVoted && setSelectedOption(index)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    {!hasVoted && (
                      <input
                        type="radio"
                        name="poll-option"
                        checked={isSelected}
                        onChange={() => setSelectedOption(index)}
                        className="w-4 h-4 text-blue-600"
                      />
                    )}
                    <span className="text-lg font-medium text-gray-800">
                      {option.text}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">
                      {percentage.toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-500">
                      {option.votes} vote{option.votes !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-400 to-indigo-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Vote Button */}
        {!hasVoted && user && (
          <div className="text-center">
            <button
              onClick={handleVote}
              disabled={voting || selectedOption === null}
              className="btn-primary disabled:opacity-50 px-8 py-3"
            >
              {voting ? 'Submitting Vote...' : 'Submit Vote'}
            </button>
          </div>
        )}

        {!user && !hasVoted && (
          <div className="text-center">
            <p className="text-gray-600 mb-4">You need to be logged in to vote</p>
            <button onClick={() => navigate('/login')} className="btn-primary">
              Login to Vote
            </button>
          </div>
        )}

        {hasVoted && (
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-lg">
              <span className="font-medium">✓ You have voted on this poll</span>
            </div>
          </div>
        )}

        {/* Tags */}
        {poll.tags && poll.tags.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {poll.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PollDetail