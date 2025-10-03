'use client'

import React from 'react'
import { Brain } from 'lucide-react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  fullScreen?: boolean
}

export default function LoadingSpinner({ 
  size = 'md', 
  text = 'Loading...', 
  fullScreen = false 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  const containerClasses = fullScreen 
    ? 'fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50'
    : 'flex items-center justify-center p-8'

  return (
    <div className={containerClasses}>
      <div className="text-center">
        <div className="relative">
          <Brain className={`${sizeClasses[size]} text-primary animate-pulse`} />
          <div className="absolute inset-0">
            <Brain className={`${sizeClasses[size]} text-accent animate-ping opacity-20`} />
          </div>
        </div>
        {text && (
          <p className={`mt-4 text-gray-600 ${textSizeClasses[size]} animate-pulse`}>
            {text}
          </p>
        )}
        <div className="mt-4 flex justify-center space-x-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  )
}

// Page Loading Component
export function PageLoading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          <Brain className="w-16 h-16 text-primary animate-pulse" />
          <div className="absolute inset-0">
            <Brain className="w-16 h-16 text-accent animate-ping opacity-20" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-dark mb-2">BrainWarrior AI</h2>
        <p className="text-gray-600 mb-6">Loading your cognitive health platform...</p>
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  )
}

// Test Loading Component
export function TestLoading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center max-w-md mx-auto">
        <div className="relative mb-8">
          <Brain className="w-20 h-20 text-primary animate-pulse mx-auto" />
          <div className="absolute inset-0">
            <Brain className="w-20 h-20 text-accent animate-ping opacity-20 mx-auto" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-dark mb-4">Preparing Your Test</h2>
        <p className="text-gray-600 mb-6">
          Our AI is setting up your personalized cognitive assessment. 
          This will take just a moment...
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
        </div>
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  )
}
