'use client'

import React, { useState } from 'react'
import { 
  Play, 
  Clock, 
  Star, 
  Heart, 
  Brain, 
  Users, 
  ArrowLeft,
  CheckCircle,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw
} from 'lucide-react'
import Link from 'next/link'

export default function BrainHealthYogaPage() {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const yogaSessions = [
    {
      id: 1,
      title: 'Morning Brain Activation',
      description: 'Start your day with gentle movements that stimulate blood flow to the brain and enhance mental clarity.',
      duration: '15 minutes',
      difficulty: 'Beginner',
      instructor: 'Dr. Sarah Johnson',
      benefits: ['Improved focus', 'Enhanced circulation', 'Mental clarity', 'Energy boost'],
      thumbnail: '/images/yoga-morning.jpg',
      videoUrl: '/videos/yoga-morning.mp4'
    },
    {
      id: 2,
      title: 'Memory Enhancement Flow',
      description: 'Specific yoga sequences designed to improve memory retention and cognitive processing speed.',
      duration: '20 minutes',
      difficulty: 'Intermediate',
      instructor: 'Master Chen',
      benefits: ['Better memory', 'Faster processing', 'Improved recall', 'Mental agility'],
      thumbnail: '/images/yoga-memory.jpg',
      videoUrl: '/videos/yoga-memory.mp4'
    },
    {
      id: 3,
      title: 'Stress Relief & Focus',
      description: 'Calming poses and breathing exercises to reduce stress and improve concentration.',
      duration: '25 minutes',
      difficulty: 'All Levels',
      instructor: 'Dr. Maria Santos',
      benefits: ['Stress reduction', 'Better focus', 'Emotional balance', 'Mental calm'],
      thumbnail: '/images/yoga-stress.jpg',
      videoUrl: '/videos/yoga-stress.mp4'
    },
    {
      id: 4,
      title: 'Balance & Coordination',
      description: 'Poses that challenge your balance and improve spatial awareness and coordination.',
      duration: '18 minutes',
      difficulty: 'Intermediate',
      instructor: 'Yoga Master Lee',
      benefits: ['Better balance', 'Improved coordination', 'Spatial awareness', 'Body control'],
      thumbnail: '/images/yoga-balance.jpg',
      videoUrl: '/videos/yoga-balance.mp4'
    },
    {
      id: 5,
      title: 'Evening Wind-Down',
      description: 'Gentle evening practice to relax the mind and prepare for restful sleep.',
      duration: '12 minutes',
      difficulty: 'Beginner',
      instructor: 'Dr. Sarah Johnson',
      benefits: ['Better sleep', 'Mental relaxation', 'Stress relief', 'Peaceful mind'],
      thumbnail: '/images/yoga-evening.jpg',
      videoUrl: '/videos/yoga-evening.mp4'
    },
    {
      id: 6,
      title: 'Cognitive Flexibility',
      description: 'Dynamic sequences that challenge your brain to adapt and improve mental flexibility.',
      duration: '22 minutes',
      difficulty: 'Advanced',
      instructor: 'Master Chen',
      benefits: ['Mental flexibility', 'Adaptability', 'Creative thinking', 'Problem solving'],
      thumbnail: '/images/yoga-flexibility.jpg',
      videoUrl: '/videos/yoga-flexibility.mp4'
    }
  ]

  const yogaBenefits = [
    {
      category: 'Physical Benefits',
      icon: <Heart className="w-6 h-6 text-primary" />,
      benefits: [
        'Improved blood circulation to the brain',
        'Enhanced balance and coordination',
        'Reduced muscle tension and stress',
        'Better posture and spinal alignment',
        'Increased flexibility and strength'
      ]
    },
    {
      category: 'Mental Benefits',
      icon: <Brain className="w-6 h-6 text-accent" />,
      benefits: [
        'Enhanced focus and concentration',
        'Improved memory and recall',
        'Reduced anxiety and depression',
        'Better emotional regulation',
        'Increased mental clarity'
      ]
    },
    {
      category: 'Cognitive Benefits',
      icon: <Star className="w-6 h-6 text-primary" />,
      benefits: [
        'Faster information processing',
        'Improved problem-solving skills',
        'Enhanced creative thinking',
        'Better decision-making abilities',
        'Increased mental resilience'
      ]
    }
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800'
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800'
      case 'Advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-blue-100 text-blue-800'
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/wellness" 
            className="inline-flex items-center text-primary hover:text-accent transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Wellness
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Brain Health Yoga
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Discover yoga practices specifically designed to enhance cognitive function, 
            improve focus, and promote overall brain health through mindful movement.
          </p>
        </div>

        {/* Video Player Section */}
        {selectedVideo && (
          <div className="mb-8">
            <div className="bg-black rounded-lg overflow-hidden shadow-lg">
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center text-white">
                  <Play className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-lg">Video Player Placeholder</p>
                  <p className="text-sm opacity-75">
                    {yogaSessions.find(s => s.id === selectedVideo)?.title}
                  </p>
                </div>
                
                {/* Video Controls */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/50 rounded-lg p-3">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </button>
                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        className="p-2 hover:bg-white/20 rounded-full transition-colors"
                      >
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <span className="text-sm">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <RotateCcw className="w-5 h-5" />
                      </button>
                      <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <Maximize2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="w-full bg-white/30 rounded-full h-1">
                      <div 
                        className="bg-primary h-1 rounded-full transition-all duration-300"
                        style={{ width: `${(currentTime / duration) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Yoga Sessions Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-dark mb-6">Yoga Sessions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {yogaSessions.map((session) => (
              <div 
                key={session.id} 
                className="card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedVideo(session.id)}
              >
                <div className="relative mb-4">
                  <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {session.duration}
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(session.difficulty)}`}>
                      {session.difficulty}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-dark">{session.title}</h3>
                  <p className="text-gray-600 text-sm">{session.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Instructor: {session.instructor}</span>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-dark text-sm">Key Benefits:</h4>
                    <div className="flex flex-wrap gap-1">
                      {session.benefits.slice(0, 3).map((benefit, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full btn-primary flex items-center justify-center">
                    <Play className="w-4 h-4 mr-2" />
                    Start Session
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-dark mb-6">Benefits of Brain Health Yoga</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {yogaBenefits.map((category, index) => (
              <div key={index} className="card">
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 mr-4">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-dark">{category.category}</h3>
                </div>
                <ul className="space-y-2">
                  {category.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Getting Started Guide */}
        <div className="card bg-gradient-to-r from-primary/5 to-accent/5">
          <h3 className="text-2xl font-bold text-dark mb-6">Getting Started with Brain Health Yoga</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-dark mb-4">Before You Begin</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Find a quiet, comfortable space with enough room to move
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Wear comfortable, loose-fitting clothing
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Have a yoga mat or soft surface ready
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Ensure you have 15-30 minutes of uninterrupted time
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-dark mb-4">Tips for Success</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Start with beginner sessions and progress gradually
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Focus on your breathing throughout the practice
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Listen to your body and modify poses as needed
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                  Practice consistently for best results
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
