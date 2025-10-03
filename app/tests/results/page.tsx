'use client'

import React, { useState } from 'react'
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle,
  Download,
  Share,
  Calendar,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'
import Link from 'next/link'

export default function TestResultsPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const testResults = {
    overallScore: 78,
    riskLevel: 'Mild',
    confidence: 85,
    lastTest: '2024-01-15',
    previousScore: 72,
    trend: 'improving'
  }

  const domainScores = [
    {
      domain: 'Memory',
      score: 82,
      previous: 75,
      trend: 'up',
      description: 'Short-term and working memory performance'
    },
    {
      domain: 'Attention',
      score: 75,
      previous: 78,
      trend: 'down',
      description: 'Focus and concentration abilities'
    },
    {
      domain: 'Language',
      score: 88,
      previous: 85,
      trend: 'up',
      description: 'Verbal fluency and comprehension'
    },
    {
      domain: 'Executive Function',
      score: 70,
      previous: 68,
      trend: 'up',
      description: 'Planning and problem-solving skills'
    },
    {
      domain: 'Visuospatial',
      score: 85,
      previous: 82,
      trend: 'up',
      description: 'Spatial awareness and visual processing'
    }
  ]

  const recommendations = [
    {
      category: 'Immediate Actions',
      priority: 'high',
      items: [
        'Schedule a follow-up with your healthcare provider',
        'Begin daily memory exercises',
        'Increase social activities'
      ]
    },
    {
      category: 'Lifestyle Changes',
      priority: 'medium',
      items: [
        'Incorporate 30 minutes of daily exercise',
        'Practice mindfulness meditation',
        'Maintain a regular sleep schedule'
      ]
    },
    {
      category: 'Long-term Strategies',
      priority: 'low',
      items: [
        'Learn a new skill or hobby',
        'Join a brain health support group',
        'Consider cognitive training programs'
      ]
    }
  ]

  const historicalData = [
    { date: '2023-10-15', score: 68, domain: 'Memory' },
    { date: '2023-11-15', score: 72, domain: 'Memory' },
    { date: '2023-12-15', score: 75, domain: 'Memory' },
    { date: '2024-01-15', score: 82, domain: 'Memory' }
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

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-primary" />
      case 'down':
        return <TrendingDown className="w-4 h-4 text-danger" />
      default:
        return <Activity className="w-4 h-4 text-gray-400" />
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

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark mb-2">
            Test Results
          </h1>
          <p className="text-gray-600">
            Your comprehensive cognitive assessment results and recommendations
          </p>
        </div>

        {/* Overall Score Card */}
        <div className="card mb-8 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-12 h-12 text-primary" />
              </div>
              <div className="text-4xl font-bold text-dark mb-2">{testResults.overallScore}</div>
              <div className="text-lg text-gray-600">Overall Score</div>
              <div className={`text-sm px-3 py-1 rounded-full mt-2 ${getRiskColor(testResults.riskLevel)}`}>
                {testResults.riskLevel} Risk
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-12 h-12 text-accent" />
              </div>
              <div className="text-4xl font-bold text-dark mb-2">{testResults.confidence}%</div>
              <div className="text-lg text-gray-600">Confidence Level</div>
              <div className="text-sm text-gray-500 mt-2">Based on test reliability</div>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                {getTrendIcon(testResults.trend)}
              </div>
              <div className="text-4xl font-bold text-dark mb-2">+{testResults.overallScore - testResults.previousScore}</div>
              <div className="text-lg text-gray-600">Score Change</div>
              <div className="text-sm text-gray-500 mt-2">Since last test</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-5 h-5" /> },
                { id: 'domains', label: 'Domain Scores', icon: <PieChart className="w-5 h-5" /> },
                { id: 'recommendations', label: 'Recommendations', icon: <CheckCircle className="w-5 h-5" /> },
                { id: 'history', label: 'History', icon: <Calendar className="w-5 h-5" /> }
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Score Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-soft/20 rounded-lg">
                  <span className="font-medium text-dark">Overall Cognitive Score</span>
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-dark mr-2">{testResults.overallScore}</span>
                    <span className="text-sm text-gray-600">/ 100</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-soft/20 rounded-lg">
                  <span className="font-medium text-dark">Risk Assessment</span>
                  <span className={`px-3 py-1 rounded-full ${getRiskColor(testResults.riskLevel)}`}>
                    {testResults.riskLevel} Risk
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-soft/20 rounded-lg">
                  <span className="font-medium text-dark">Test Confidence</span>
                  <span className="text-lg font-semibold text-primary">{testResults.confidence}%</span>
                </div>
                
                <div className="flex justify-between items-center p-4 bg-soft/20 rounded-lg">
                  <span className="font-medium text-dark">Score Trend</span>
                  <div className="flex items-center">
                    {getTrendIcon(testResults.trend)}
                    <span className="ml-2 text-sm text-gray-600 capitalize">{testResults.trend}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Key Insights</h3>
              <div className="space-y-4">
                <div className="p-4 bg-primary/10 rounded-lg">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1" />
                    <div>
                      <h4 className="font-semibold text-dark">Strengths</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Your language and visuospatial abilities are performing well above average.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-warn/10 rounded-lg">
                  <div className="flex items-start">
                    <AlertCircle className="w-5 h-5 text-warn mr-3 mt-1" />
                    <div>
                      <h4 className="font-semibold text-dark">Areas for Improvement</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Executive function and attention could benefit from targeted exercises.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="flex items-start">
                    <TrendingUp className="w-5 h-5 text-accent mr-3 mt-1" />
                    <div>
                      <h4 className="font-semibold text-dark">Progress</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        You've shown improvement in memory and overall cognitive function.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'domains' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Cognitive Domain Scores</h3>
              <div className="space-y-4">
                {domainScores.map((domain, index) => (
                  <div key={index} className="p-4 bg-soft/20 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-dark">{domain.domain}</h4>
                        <p className="text-sm text-gray-600">{domain.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-dark">{domain.score}</div>
                        <div className="flex items-center text-sm text-gray-600">
                          {getTrendIcon(domain.trend)}
                          <span className="ml-1">
                            {domain.trend === 'up' ? '+' : '-'}{Math.abs(domain.score - domain.previous)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${domain.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div className="space-y-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-dark">{rec.category}</h3>
                  <span className={`text-sm font-medium ${getPriorityColor(rec.priority)}`}>
                    {rec.priority} Priority
                  </span>
                </div>
                <ul className="space-y-2">
                  {rec.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-primary mr-3 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="card">
            <h3 className="text-xl font-semibold text-dark mb-6">Test History</h3>
            <div className="space-y-4">
              {historicalData.map((data, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-soft/20 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-dark">{data.date}</div>
                      <div className="text-sm text-gray-600">{data.domain} Test</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-dark">{data.score}</div>
                    <div className="text-sm text-gray-600">Score</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <button className="btn-primary px-6 py-3 flex items-center">
            <Download className="w-5 h-5 mr-2" />
            Download Report
          </button>
          <button className="btn-secondary px-6 py-3 flex items-center">
            <Share className="w-5 h-5 mr-2" />
            Share Results
          </button>
          <Link href="/wellness" className="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary/5 transition-colors flex items-center">
            <Brain className="w-5 h-5 mr-2" />
            Wellness Tips
          </Link>
        </div>
      </div>
    </div>
  )
}
