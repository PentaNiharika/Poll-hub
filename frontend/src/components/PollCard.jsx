import React from 'react'
import { Link } from 'react-router-dom'
import { ClockIcon, UserIcon, ChartBarIcon } from '@heroicons/react/24/outline'

const PollCard = ({ poll }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="card p-6 hover:transform hover:scale-105 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 line-clamp-2">
          {poll.title}
        </h3>
        <div className="flex items-center space-x-1 text-gray-500 text-sm">
          <ChartBarIcon className="w-4 h-4" />
          <span>{poll.totalVotes}</span>
        </div>
      </div>

      {poll.description && (
        <p className="text-gray-600 mb-4 line-clamp-2">
          {poll.description}
        </p>
      )}

      <div className="space-y-2 mb-6">
        {poll.options.slice(0, 3).map((option, index) => {
          const percentage = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0
          return (
            <div key={index} className="bg-gray-50 rounded-lg p-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-700">{option.text}</span>
                <span className="text-sm font-semibold text-blue-600">
                  {percentage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          )
        })}
        {poll.options.length > 3 && (
          <div className="text-sm text-gray-500 text-center">
            +{poll.options.length - 3} more options
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <UserIcon className="w-4 h-4" />
            <span>{poll.creator.username}</span>
          </div>
          <div className="flex items-center space-x-1">
            <ClockIcon className="w-4 h-4" />
            <span>{formatDate(poll.createdAt)}</span>
          </div>
        </div>
        <Link
          to={`/poll/${poll._id}`}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 text-sm font-medium"
        >
          View Poll
        </Link>
      </div>

      {poll.tags && poll.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {poll.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default PollCard