'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Brain, 
  Play, 
  BarChart3, 
  Calendar, 
  Heart, 
  Users,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  FileText,
  Video,
  ArrowRight,
  Sparkles,
  Target,
  Award,
  Zap,
  Globe,
  Shield
} from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function PatientDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading user data
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const recentTests = [
    {
      id: 1,
      date: '2024-01-15',
      type: 'Full Cognitive Assessment',
      score: 85,
      risk: 'Low',
      status: 'completed',
      duration: '25 min',
      improvements: ['Memory', 'Attention']
    },
    {
      id: 2,
      date: '2024-01-10',
      type: 'Memory Test',
      score: 78,
      risk: 'Mild',
      status: 'completed',
      duration: '15 min',
      improvements: ['Processing Speed']
    },
    {
      id: 3,
      date: '2024-01-08',
      type: 'Speech Analysis',
      score: 92,
      risk: 'Low',
      status: 'completed',
      duration: '8 min',
      improvements: ['Language Fluency']
    }
  ]

  const upcomingTasks = [
    {
      id: 1,
      title: 'Weekly Memory Test',
      dueDate: '2024-01-20',
      type: 'test',
      priority: 'medium',
      estimatedTime: '15 min',
      description: 'Assess your memory and recall abilities'
    },
    {
      id: 2,
      title: 'Daily Brain Exercise',
      dueDate: 'Today',
      type: 'exercise',
      priority: 'high',
      estimatedTime: '10 min',
      description: 'Complete your daily cognitive training'
    },
    {
      id: 3,
      title: 'Monthly Full Assessment',
      dueDate: '2024-02-01',
      type: 'assessment',
      priority: 'low',
      estimatedTime: '30 min',
      description: 'Comprehensive cognitive health evaluation'
    }
  ]

  const wellnessTips = [
    {
      title: 'Stay Socially Active',
      description: 'Regular social interaction helps maintain cognitive function',
      icon: <Users className="w-6 h-6 text-primary" />,
      action: 'Join a community group',
      completed: false
    },
    {
      title: 'Physical Exercise',
      description: '30 minutes of daily exercise improves brain health',
      icon: <Heart className="w-6 h-6 text-accent" />,
      action: 'Take a 30-min walk',
      completed: true
    },
    {
      title: 'Mental Stimulation',
      description: 'Engage in puzzles, reading, or learning new skills',
      icon: <Brain className="w-6 h-6 text-primary" />,
      action: 'Read for 20 minutes',
      completed: false
    }
  ]

  const achievements = [
    {
      id: 1,
      title: 'First Assessment',
      description: 'Completed your first cognitive test',
      icon: <Award className="w-6 h-6 text-warn" />,
      earned: true,
      date: '2024-01-08'
    },
    {
      id: 2,
      title: 'Consistent Tracker',
      description: 'Completed 7 days in a row',
      icon: <Target className="w-6 h-6 text-primary" />,
      earned: true,
      date: '2024-01-15'
    },
    {
      id: 3,
      title: 'Language Master',
      description: 'Used the platform in 3 different languages',
      icon: <Globe className="w-6 h-6 text-accent" />,
      earned: false,
      date: null
    }
  ]

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low':
        return 'risk-low'
      case 'mild':
        return 'risk-mild'
      case 'moderate':
        return 'risk-moderate'
      case 'high':
        return 'risk-high'
      default:
        return 'risk-low'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-danger'
      case 'medium':
        return 'text-warn'
      case 'low':
        return 'text-primary'
      default:
        return 'text-gray-600'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold text-dark mb-2">Loading your dashboard...</h2>
          <p className="text-gray-600">Preparing your cognitive health insights</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-dark mb-2">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-gray-600">
                Monitor your cognitive health and track your progress with BrainWarrior AI
              </p>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-gray-600">Current Streak</div>
                <div className="text-2xl font-bold text-primary">7 days</div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: <Brain className="w-8 h-8 text-primary" />, value: "12", label: "Tests Completed", trend: "+2 this week", color: "text-primary" },
            { icon: <TrendingUp className="w-8 h-8 text-accent" />, value: "85", label: "Average Score", trend: "+5% improvement", color: "text-accent" },
            { icon: <CheckCircle className="w-8 h-8 text-primary" />, value: "7", label: "Day Streak", trend: "Keep it up!", color: "text-primary" },
            { icon: <Calendar className="w-8 h-8 text-accent" />, value: "3", label: "Upcoming Tests", trend: "Next: Tomorrow", color: "text-accent" }
          ].map((stat, index) => (
            <div 
              key={index}
              className="card text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex justify-center mb-3">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-dark mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
              <div className={`text-xs ${stat.color} font-medium`}>{stat.trend}</div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-5 h-5" /> },
                { id: 'tests', label: 'Tests', icon: <Brain className="w-5 h-5" /> },
                { id: 'progress', label: 'Progress', icon: <TrendingUp className="w-5 h-5" /> },
                { id: 'wellness', label: 'Wellness', icon: <Heart className="w-5 h-5" /> }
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
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Tests */}
            <div className="lg:col-span-2">
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-dark">Recent Tests</h3>
                  <Link href="/tests" className="text-primary hover:text-accent font-medium">
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {recentTests.map((test) => (
                    <div key={test.id} className="flex items-center justify-between p-4 bg-soft/20 rounded-lg">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                          <Brain className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-dark">{test.type}</div>
                          <div className="text-sm text-gray-600">{test.date}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-dark">{test.score}</div>
                        <div className={`text-sm px-2 py-1 rounded-full ${getRiskColor(test.risk)}`}>
                          {test.risk} Risk
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div>
              <div className="card">
                <h3 className="text-xl font-semibold text-dark mb-6">Upcoming Tasks</h3>
                <div className="space-y-4">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-soft/20 rounded-lg">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mr-3">
                          <Clock className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <div className="font-medium text-dark text-sm">{task.title}</div>
                          <div className="text-xs text-gray-600">{task.dueDate}</div>
                        </div>
                      </div>
                      <div className={`text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tests' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-dark mb-2">Available Tests</h2>
              <p className="text-gray-600">Choose a test to assess your cognitive health</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  href: "/tests/cognitive",
                  icon: <Brain className="w-8 h-8 text-primary" />,
                  title: "Cognitive Tests",
                  description: "Memory, attention, and executive function assessments",
                  duration: "15-25 min",
                  difficulty: "Medium",
                  color: "primary",
                  features: ["Memory Tests", "Attention Tasks", "Executive Function"]
                },
                {
                  href: "/tests/speech",
                  icon: <Zap className="w-8 h-8 text-accent" />,
                  title: "Speech Analysis",
                  description: "Voice pattern and language complexity analysis",
                  duration: "5-10 min",
                  difficulty: "Easy",
                  color: "accent",
                  features: ["Voice Recording", "Language Analysis", "Fluency Test"]
                },
                {
                  href: "/tests/picture",
                  icon: <Target className="w-8 h-8 text-primary" />,
                  title: "Picture Tests",
                  description: "Visual recognition and spatial reasoning tasks",
                  duration: "10-15 min",
                  difficulty: "Medium",
                  color: "primary",
                  features: ["Visual Recognition", "Spatial Reasoning", "Pattern Matching"]
                }
              ].map((test, index) => (
                <Link 
                  key={index}
                  href={test.href}
                  className="card hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group animate-fade-in"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 bg-${test.color}/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      {test.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-dark mb-2">{test.title}</h3>
                    <p className="text-gray-600 mb-4">{test.description}</p>
                    
                    <div className="flex justify-center space-x-4 mb-4 text-sm">
                      <div className="flex items-center text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        {test.duration}
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Shield className="w-4 h-4 mr-1" />
                        {test.difficulty}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {test.features.map((feature, idx) => (
                        <span key={idx} className="px-2 py-1 bg-soft/30 text-xs rounded-full text-gray-600">
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    <div className={`flex items-center justify-center text-${test.color} group-hover:translate-x-1 transition-transform`}>
                      <Play className="w-5 h-5 mr-2" />
                      Start Test
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-dark mb-2">Your Progress</h2>
              <p className="text-gray-600">Track your cognitive health journey over time</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold text-dark mb-6">Score Trends</h3>
                <div className="h-64 bg-gradient-to-br from-soft/20 to-white rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-gray-600">Chart visualization coming soon</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-semibold text-dark mb-6">Achievements</h3>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={achievement.id}
                      className={`flex items-center p-4 rounded-lg transition-all duration-300 ${
                        achievement.earned 
                          ? 'bg-gradient-to-r from-warn/10 to-primary/10 border border-warn/20' 
                          : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className={`mr-4 ${achievement.earned ? 'text-warn' : 'text-gray-400'}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold ${achievement.earned ? 'text-dark' : 'text-gray-500'}`}>
                          {achievement.title}
                        </h4>
                        <p className={`text-sm ${achievement.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                          {achievement.description}
                        </p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-gray-500 mt-1">Earned on {achievement.date}</p>
                        )}
                      </div>
                      {achievement.earned && (
                        <CheckCircle className="w-5 h-5 text-warn" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wellness' && (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-dark mb-2">Wellness & Recovery</h2>
              <p className="text-gray-600">Take care of your brain health with these activities</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="card">
                <h3 className="text-xl font-semibold text-dark mb-6">Daily Wellness Tips</h3>
                <div className="space-y-4">
                  {wellnessTips.map((tip, index) => (
                    <div 
                      key={index} 
                      className={`flex items-start p-4 rounded-lg transition-all duration-300 ${
                        tip.completed 
                          ? 'bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20' 
                          : 'bg-soft/20 hover:bg-soft/30'
                      }`}
                    >
                      <div className={`mr-4 ${tip.completed ? 'text-primary' : 'text-gray-400'}`}>
                        {tip.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold mb-1 ${tip.completed ? 'text-dark' : 'text-gray-700'}`}>
                          {tip.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">{tip.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-primary font-medium">{tip.action}</span>
                          {tip.completed && (
                            <CheckCircle className="w-4 h-4 text-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-semibold text-dark mb-6">Yoga & Exercise</h3>
                <div className="space-y-4">
                  <Link href="/wellness/yoga" className="flex items-center p-4 bg-soft/20 rounded-lg hover:bg-soft/30 transition-all duration-300 hover:scale-105 group">
                    <Video className="w-6 h-6 text-primary mr-4 group-hover:scale-110 transition-transform" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-dark">Brain Health Yoga</h4>
                      <p className="text-sm text-gray-600">15-minute guided sessions</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="/wellness/exercises" className="flex items-center p-4 bg-soft/20 rounded-lg hover:bg-soft/30 transition-all duration-300 hover:scale-105 group">
                    <Heart className="w-6 h-6 text-accent mr-4 group-hover:scale-110 transition-transform" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-dark">Cognitive Exercises</h4>
                      <p className="text-sm text-gray-600">Daily brain training activities</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="/wellness/motivation" className="flex items-center p-4 bg-soft/20 rounded-lg hover:bg-soft/30 transition-all duration-300 hover:scale-105 group">
                    <Sparkles className="w-6 h-6 text-primary mr-4 group-hover:scale-110 transition-transform" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-dark">Motivational Content</h4>
                      <p className="text-sm text-gray-600">Success stories and encouragement</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
