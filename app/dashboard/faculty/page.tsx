'use client'

import React, { useState } from 'react'
import { 
  BarChart3, 
  Users, 
  Brain, 
  TrendingUp, 
  FileText, 
  Download,
  Filter,
  Search,
  Calendar,
  Award,
  Target,
  Activity,
  Eye,
  EyeOff,
  RefreshCw
} from 'lucide-react'

export default function FacultyDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [showSensitiveData, setShowSensitiveData] = useState(false)

  const stats = [
    {
      title: "Total Participants",
      value: "2,847",
      change: "+12%",
      changeType: "positive",
      icon: <Users className="w-6 h-6 text-primary" />
    },
    {
      title: "Research Studies",
      value: "15",
      change: "+3",
      changeType: "positive",
      icon: <FileText className="w-6 h-6 text-accent" />
    },
    {
      title: "Data Points Collected",
      value: "1.2M",
      change: "+8%",
      changeType: "positive",
      icon: <BarChart3 className="w-6 h-6 text-primary" />
    },
    {
      title: "Publications",
      value: "8",
      change: "+2",
      changeType: "positive",
      icon: <Award className="w-6 h-6 text-accent" />
    }
  ]

  const recentStudies = [
    {
      id: 1,
      title: "Early Detection Patterns in MCI",
      participants: 450,
      status: "Active",
      startDate: "2024-01-15",
      progress: 75,
      type: "Longitudinal"
    },
    {
      id: 2,
      title: "Multilingual Cognitive Assessment",
      participants: 320,
      status: "Active",
      startDate: "2024-02-01",
      progress: 60,
      type: "Cross-cultural"
    },
    {
      id: 3,
      title: "AI Model Validation Study",
      participants: 180,
      status: "Completed",
      startDate: "2023-11-01",
      progress: 100,
      type: "Validation"
    }
  ]

  const dataInsights = [
    {
      metric: "Average Test Completion Rate",
      value: "94.2%",
      trend: "up",
      description: "Participants complete cognitive assessments successfully"
    },
    {
      metric: "AI Model Accuracy",
      value: "95.8%",
      trend: "up",
      description: "Validated against clinical gold standards"
    },
    {
      metric: "Data Quality Score",
      value: "98.1%",
      trend: "up",
      description: "High-quality data collection and processing"
    },
    {
      metric: "Participant Retention",
      value: "87.3%",
      trend: "up",
      description: "Long-term study participation rates"
    }
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'studies', label: 'Research Studies', icon: <FileText className="w-5 h-5" /> },
    { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'data', label: 'Data Export', icon: <Download className="w-5 h-5" /> }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-dark">Faculty Dashboard</h1>
              <p className="text-gray-600 mt-1">Research analytics and data insights</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowSensitiveData(!showSensitiveData)}
                className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {showSensitiveData ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                {showSensitiveData ? 'Hide' : 'Show'} Sensitive Data
              </button>
              <button className="btn-primary flex items-center">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Data
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-dark mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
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

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Data Insights */}
                <div>
                  <h3 className="text-lg font-semibold text-dark mb-4">Key Performance Indicators</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dataInsights.map((insight, index) => (
                      <div key={index} className="card">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-dark">{insight.metric}</h4>
                          <div className="flex items-center text-green-600">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            <span className="text-sm font-medium">{insight.value}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{insight.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Studies */}
                <div>
                  <h3 className="text-lg font-semibold text-dark mb-4">Recent Research Studies</h3>
                  <div className="space-y-4">
                    {recentStudies.map((study) => (
                      <div key={study.id} className="card">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-dark">{study.title}</h4>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                              <span className="flex items-center">
                                <Users className="w-4 h-4 mr-1" />
                                {study.participants} participants
                              </span>
                              <span className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                Started {study.startDate}
                              </span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                study.status === 'Active' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {study.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium text-dark">{study.progress}%</div>
                            <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                              <div 
                                className="bg-primary h-2 rounded-full transition-all duration-300"
                                style={{ width: `${study.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'studies' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-dark">Research Studies Management</h3>
                  <button className="btn-primary">Create New Study</button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {recentStudies.map((study) => (
                    <div key={study.id} className="card">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-dark">{study.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          study.status === 'Active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {study.status}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between">
                          <span>Participants:</span>
                          <span className="font-medium">{study.participants}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Type:</span>
                          <span className="font-medium">{study.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Progress:</span>
                          <span className="font-medium">{study.progress}%</span>
                        </div>
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <button className="flex-1 btn-secondary text-sm">View Details</button>
                        <button className="flex-1 btn-primary text-sm">Export Data</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-dark">Advanced Analytics</h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="card">
                    <h4 className="font-medium text-dark mb-4">Participant Demographics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Age 18-35</span>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '25%' }}></div>
                          </div>
                          <span className="text-sm font-medium">25%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Age 36-55</span>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-accent h-2 rounded-full" style={{ width: '45%' }}></div>
                          </div>
                          <span className="text-sm font-medium">45%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Age 55+</span>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '30%' }}></div>
                          </div>
                          <span className="text-sm font-medium">30%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <h4 className="font-medium text-dark mb-4">Test Completion Rates</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Cognitive Tests</span>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                          </div>
                          <span className="text-sm font-medium">94%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Speech Analysis</span>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                          </div>
                          <span className="text-sm font-medium">87%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Picture Tests</span>
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '91%' }}></div>
                          </div>
                          <span className="text-sm font-medium">91%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-dark">Data Export & Management</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="card">
                    <h4 className="font-medium text-dark mb-4">Export Options</h4>
                    <div className="space-y-3">
                      <button className="w-full btn-secondary flex items-center justify-center">
                        <Download className="w-4 h-4 mr-2" />
                        Export Raw Data (CSV)
                      </button>
                      <button className="w-full btn-secondary flex items-center justify-center">
                        <FileText className="w-4 h-4 mr-2" />
                        Export Reports (PDF)
                      </button>
                      <button className="w-full btn-secondary flex items-center justify-center">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Export Analytics (JSON)
                      </button>
                    </div>
                  </div>

                  <div className="card">
                    <h4 className="font-medium text-dark mb-4">Data Filters</h4>
                    <div className="space-y-3">
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white text-dark">
                        <option>All Studies</option>
                        <option>Active Studies Only</option>
                        <option>Completed Studies</option>
                      </select>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white text-dark">
                        <option>All Time</option>
                        <option>Last 30 Days</option>
                        <option>Last 6 Months</option>
                        <option>Last Year</option>
                      </select>
                      <button className="w-full btn-primary">
                        Apply Filters
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
