'use client'

import React, { useState } from 'react'
import { 
  Heart, 
  Brain, 
  Users, 
  Video, 
  BookOpen, 
  Lightbulb,
  Play,
  Clock,
  Star,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Shield
} from 'lucide-react'
import Link from 'next/link'

export default function WellnessPage() {
  const [activeTab, setActiveTab] = useState('tips')

  const wellnessTips = [
    {
      id: 1,
      title: 'Stay Socially Active',
      description: 'Regular social interaction helps maintain cognitive function and emotional well-being.',
      category: 'Social',
      icon: <Users className="w-6 h-6 text-primary" />,
      tips: [
        'Join a book club or discussion group',
        'Volunteer in your community',
        'Maintain regular contact with family and friends',
        'Participate in group activities or classes'
      ]
    },
    {
      id: 2,
      title: 'Physical Exercise',
      description: 'Regular physical activity improves blood flow to the brain and supports cognitive health.',
      category: 'Physical',
      icon: <Heart className="w-6 h-6 text-accent" />,
      tips: [
        'Aim for 30 minutes of moderate exercise daily',
        'Include both cardio and strength training',
        'Try activities like walking, swimming, or dancing',
        'Consider yoga or tai chi for mind-body connection'
      ]
    },
    {
      id: 3,
      title: 'Mental Stimulation',
      description: 'Engage your brain with challenging activities to build cognitive reserve.',
      category: 'Mental',
      icon: <Brain className="w-6 h-6 text-primary" />,
      tips: [
        'Learn a new skill or hobby',
        'Do puzzles, crosswords, or brain games',
        'Read books, newspapers, or magazines',
        'Take up a musical instrument or language'
      ]
    },
    {
      id: 4,
      title: 'Healthy Diet',
      description: 'A brain-healthy diet supports cognitive function and reduces dementia risk.',
      category: 'Nutrition',
      icon: <Heart className="w-6 h-6 text-accent" />,
      tips: [
        'Eat plenty of fruits and vegetables',
        'Include omega-3 rich foods like fish',
        'Limit processed foods and sugar',
        'Stay hydrated with water throughout the day'
      ]
    },
    {
      id: 5,
      title: 'Quality Sleep',
      description: 'Adequate sleep is essential for memory consolidation and brain health.',
      category: 'Sleep',
      icon: <Shield className="w-6 h-6 text-primary" />,
      tips: [
        'Aim for 7-9 hours of sleep per night',
        'Maintain a consistent sleep schedule',
        'Create a relaxing bedtime routine',
        'Keep your bedroom cool, dark, and quiet'
      ]
    },
    {
      id: 6,
      title: 'Stress Management',
      description: 'Chronic stress can negatively impact brain health and cognitive function.',
      category: 'Mental Health',
      icon: <Heart className="w-6 h-6 text-accent" />,
      tips: [
        'Practice meditation or mindfulness',
        'Try deep breathing exercises',
        'Engage in relaxing activities like reading',
        'Consider professional help if needed'
      ]
    }
  ]

  const yogaVideos = [
    {
      id: 1,
      title: 'Morning Brain Yoga',
      description: 'Gentle yoga poses to energize your mind and body',
      duration: '15 minutes',
      difficulty: 'Beginner',
      category: 'Morning',
      thumbnail: '/images/yoga1.jpg',
      instructor: 'Dr. Sarah Johnson'
    },
    {
      id: 2,
      title: 'Memory Enhancement Flow',
      description: 'Yoga sequences designed to improve focus and memory',
      duration: '20 minutes',
      difficulty: 'Intermediate',
      category: 'Cognitive',
      thumbnail: '/images/yoga2.jpg',
      instructor: 'Master Chen'
    },
    {
      id: 3,
      title: 'Stress Relief & Relaxation',
      description: 'Calming poses to reduce stress and promote mental clarity',
      duration: '25 minutes',
      difficulty: 'All Levels',
      category: 'Relaxation',
      thumbnail: '/images/yoga3.jpg',
      instructor: 'Dr. Maria Santos'
    },
    {
      id: 4,
      title: 'Balance & Coordination',
      description: 'Poses to improve balance and spatial awareness',
      duration: '18 minutes',
      difficulty: 'Intermediate',
      category: 'Balance',
      thumbnail: '/images/yoga4.jpg',
      instructor: 'Yoga Master Lee'
    }
  ]

  const motivationalQuotes = [
    {
      text: "The brain is like a muscle - the more you use it, the stronger it gets.",
      author: "Dr. Norman Doidge"
    },
    {
      text: "Every day is a new opportunity to strengthen your mind and improve your cognitive health.",
      author: "Brain Health Institute"
    },
    {
      text: "Small, consistent actions lead to significant improvements in brain health over time.",
      author: "Dr. Daniel Amen"
    },
    {
      text: "Your brain has the remarkable ability to adapt and grow throughout your entire life.",
      author: "Dr. Michael Merzenich"
    }
  ]

  const successStories = [
    {
      name: 'Margaret, 72',
      story: 'After starting daily brain exercises and yoga, I noticed improved memory and focus within just 3 months.',
      improvement: 'Memory +25%',
      duration: '6 months'
    },
    {
      name: 'Robert, 68',
      story: 'Regular meditation and social activities helped me feel more confident and mentally sharp.',
      improvement: 'Confidence +40%',
      duration: '4 months'
    },
    {
      name: 'Linda, 75',
      story: 'Combining physical exercise with cognitive training has given me a new sense of purpose and vitality.',
      improvement: 'Overall Well-being +35%',
      duration: '8 months'
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            Wellness & Brain Health
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover evidence-based strategies, exercises, and resources to maintain 
            and improve your cognitive health throughout your life.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'tips', label: 'Wellness Tips', icon: <Lightbulb className="w-5 h-5" /> },
                { id: 'yoga', label: 'Yoga & Exercise', icon: <Video className="w-5 h-5" /> },
                { id: 'motivation', label: 'Motivation', icon: <Heart className="w-5 h-5" /> },
                { id: 'resources', label: 'Resources', icon: <BookOpen className="w-5 h-5" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.icon}
                  <span className="ml-2">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'tips' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wellnessTips.map((tip) => (
                <div key={tip.id} className="card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-xl bg-primary/10 mr-4">
                      {tip.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-dark">{tip.title}</h3>
                      <div className="text-sm text-gray-500">{tip.category}</div>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{tip.description}</p>
                  <ul className="space-y-2">
                    {tip.tips.map((item, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'yoga' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-dark mb-4">Yoga for Brain Health</h2>
              <p className="text-lg text-gray-600">
                Gentle yoga practices designed to enhance cognitive function, 
                improve focus, and promote overall brain health.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {yogaVideos.map((video) => (
                <div key={video.id} className="card hover:shadow-lg transition-all duration-300">
                  <div className="relative mb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-dark">{video.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        video.difficulty === 'Beginner' ? 'bg-primary/10 text-primary' :
                        video.difficulty === 'Intermediate' ? 'bg-warn/10 text-warn' :
                        'bg-accent/10 text-accent'
                      }`}>
                        {video.difficulty}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm">{video.description}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Instructor: {video.instructor}</span>
                      <span>Category: {video.category}</span>
                    </div>
                    
                    <button className="w-full btn-primary flex items-center justify-center">
                      <Play className="w-4 h-4 mr-2" />
                      Start Video
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="card bg-gradient-to-r from-primary/5 to-accent/5">
              <h3 className="text-xl font-semibold text-dark mb-4">Yoga Benefits for Brain Health</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-dark mb-2">Physical Benefits</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Improved blood circulation to the brain</li>
                    <li>• Enhanced balance and coordination</li>
                    <li>• Reduced stress and tension</li>
                    <li>• Better sleep quality</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-dark mb-2">Mental Benefits</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Increased focus and concentration</li>
                    <li>• Enhanced memory function</li>
                    <li>• Reduced anxiety and depression</li>
                    <li>• Improved emotional regulation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'motivation' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-dark mb-4">Stay Motivated</h2>
              <p className="text-lg text-gray-600">
                Find inspiration and encouragement on your brain health journey.
              </p>
            </div>

            {/* Daily Quote */}
            <div className="card bg-gradient-to-r from-primary to-accent text-white">
              <div className="text-center">
                <Lightbulb className="w-12 h-12 mx-auto mb-4 text-white" />
                <blockquote className="text-xl md:text-2xl font-medium mb-4 text-white">
                  "{motivationalQuotes[0].text}"
                </blockquote>
                <cite className="text-white/95 font-medium">— {motivationalQuotes[0].author}</cite>
              </div>
            </div>

            {/* Success Stories */}
            <div>
              <h3 className="text-2xl font-bold text-dark mb-6">Success Stories</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {successStories.map((story, index) => (
                  <div key={index} className="card hover:shadow-lg transition-all duration-300">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <TrendingUp className="w-8 h-8 text-primary" />
                      </div>
                      <h4 className="font-semibold text-dark">{story.name}</h4>
                      <div className="text-sm text-gray-500">{story.duration} journey</div>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm italic">"{story.story}"</p>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{story.improvement}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Motivation Tips */}
            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Motivation Tips</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1" />
                    <div>
                      <h4 className="font-semibold text-dark">Set Small Goals</h4>
                      <p className="text-sm text-gray-600">Break your brain health journey into manageable daily actions.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1" />
                    <div>
                      <h4 className="font-semibold text-dark">Track Progress</h4>
                      <p className="text-sm text-gray-600">Monitor your improvements to stay motivated and see results.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1" />
                    <div>
                      <h4 className="font-semibold text-dark">Celebrate Wins</h4>
                      <p className="text-sm text-gray-600">Acknowledge and celebrate even small improvements.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1" />
                    <div>
                      <h4 className="font-semibold text-dark">Stay Consistent</h4>
                      <p className="text-sm text-gray-600">Regular practice is more important than perfect performance.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-dark mb-4">Additional Resources</h2>
              <p className="text-lg text-gray-600">
                Explore more tools and information to support your brain health journey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="card hover:shadow-lg transition-all duration-300">
                <div className="text-center mb-4">
                  <BookOpen className="w-12 h-12 text-primary mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-dark">Brain Health Books</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• "The Brain That Changes Itself" by Norman Doidge</li>
                  <li>• "Keep Your Brain Alive" by Lawrence Katz</li>
                  <li>• "The Memory Book" by Harry Lorayne</li>
                </ul>
              </div>

              <div className="card hover:shadow-lg transition-all duration-300">
                <div className="text-center mb-4">
                  <Users className="w-12 h-12 text-accent mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-dark">Support Groups</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Local Alzheimer's Association chapters</li>
                  <li>• Online brain health communities</li>
                  <li>• Caregiver support networks</li>
                </ul>
              </div>

              <div className="card hover:shadow-lg transition-all duration-300">
                <div className="text-center mb-4">
                  <Brain className="w-12 h-12 text-primary mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-dark">Brain Training Apps</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Lumosity</li>
                  <li>• Peak</li>
                  <li>• CogniFit</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
