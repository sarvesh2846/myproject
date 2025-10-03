'use client'

import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Users, 
  AlertCircle, 
  CheckCircle, 
  TrendingUp, 
  Calendar,
  Brain,
  FileText,
  Heart,
  Clock,
  Bell
} from 'lucide-react'
import Link from 'next/link'

export default function GuardianDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('patients')

  const linkedPatients = [
    {
      id: 1,
      name: 'John Smith',
      relationship: 'Father',
      lastTest: '2024-01-15',
      riskLevel: 'Low',
      score: 85,
      status: 'stable',
      alerts: 0
    },
    {
      id: 2,
      name: 'Mary Johnson',
      relationship: 'Mother',
      lastTest: '2024-01-12',
      riskLevel: 'Mild',
      score: 72,
      status: 'declining',
      alerts: 2
    }
  ]

  const recentAlerts = [
    {
      id: 1,
      patient: 'Mary Johnson',
      type: 'decline',
      message: 'Memory test scores have decreased by 15% over the past month',
      date: '2024-01-14',
      priority: 'high'
    },
    {
      id: 2,
      patient: 'John Smith',
      type: 'reminder',
      message: 'Weekly cognitive assessment is due',
      date: '2024-01-13',
      priority: 'medium'
    }
  ]

  const upcomingTasks = [
    {
      id: 1,
      patient: 'Mary Johnson',
      task: 'Monthly Assessment',
      dueDate: '2024-01-25',
      priority: 'high'
    },
    {
      id: 2,
      patient: 'John Smith',
      task: 'Weekly Check-in',
      dueDate: '2024-01-20',
      priority: 'medium'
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return 'text-primary'
      case 'declining':
        return 'text-danger'
      case 'improving':
        return 'text-accent'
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
            Guardian Dashboard
          </h1>
          <p className="text-gray-600">
            Monitor your loved ones' cognitive health and track their progress
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">{linkedPatients.length}</div>
            <div className="text-sm text-gray-600">Linked Patients</div>
          </div>
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <AlertCircle className="w-8 h-8 text-danger" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">3</div>
            <div className="text-sm text-gray-600">Active Alerts</div>
          </div>
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">12</div>
            <div className="text-sm text-gray-600">Tests Monitored</div>
          </div>
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <Calendar className="w-8 h-8 text-accent" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">5</div>
            <div className="text-sm text-gray-600">Upcoming Tasks</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'patients', label: 'Patients', icon: <Users className="w-5 h-5" /> },
                { id: 'alerts', label: 'Alerts', icon: <Bell className="w-5 h-5" /> },
                { id: 'reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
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
        {activeTab === 'patients' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Patient List */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-dark">Linked Patients</h3>
                <Link href="/patients/add" className="text-primary hover:text-accent font-medium">
                  + Add Patient
                </Link>
              </div>
              <div className="space-y-4">
                {linkedPatients.map((patient) => (
                  <div key={patient.id} className="p-4 bg-soft/20 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-dark">{patient.name}</div>
                          <div className="text-sm text-gray-600">{patient.relationship}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm px-2 py-1 rounded-full ${getRiskColor(patient.riskLevel)}`}>
                          {patient.riskLevel} Risk
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          Score: {patient.score}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-2 ${getStatusColor(patient.status)}`}></div>
                        <span className="text-sm text-gray-600 capitalize">{patient.status}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {patient.alerts > 0 && (
                          <div className="flex items-center text-danger">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            <span className="text-sm">{patient.alerts}</span>
                          </div>
                        )}
                        <Link 
                          href={`/patients/${patient.id}`}
                          className="text-primary hover:text-accent text-sm font-medium"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Tasks */}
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
                        <div className="font-medium text-dark text-sm">{task.task}</div>
                        <div className="text-xs text-gray-600">{task.patient} • {task.dueDate}</div>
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
        )}

        {activeTab === 'alerts' && (
          <div className="card">
            <h3 className="text-xl font-semibold text-dark mb-6">Recent Alerts</h3>
            <div className="space-y-4">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="p-4 bg-soft/20 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <div className={`w-3 h-3 rounded-full mt-2 mr-3 ${getPriorityColor(alert.priority)}`}></div>
                      <div>
                        <div className="font-semibold text-dark">{alert.patient}</div>
                        <div className="text-sm text-gray-600 mb-1">{alert.message}</div>
                        <div className="text-xs text-gray-500">{alert.date}</div>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(alert.priority)}`}>
                      {alert.priority}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {linkedPatients.map((patient) => (
              <div key={patient.id} className="card">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-dark">{patient.name}</h3>
                  <div className={`text-sm px-2 py-1 rounded-full inline-block ${getRiskColor(patient.riskLevel)}`}>
                    {patient.riskLevel} Risk
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Last Test:</span>
                    <span className="text-dark">{patient.lastTest}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Score:</span>
                    <span className="text-dark">{patient.score}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className={`capitalize ${getStatusColor(patient.status)}`}>{patient.status}</span>
                  </div>
                </div>
                <Link 
                  href={`/patients/${patient.id}/reports`}
                  className="w-full btn-primary text-center block"
                >
                  View Full Report
                </Link>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'wellness' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Wellness Resources</h3>
              <div className="space-y-4">
                <Link href="/wellness/tips" className="flex items-center p-4 bg-soft/20 rounded-lg hover:bg-soft/30 transition-colors">
                  <Heart className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <h4 className="font-semibold text-dark">Caregiving Tips</h4>
                    <p className="text-sm text-gray-600">Support strategies for dementia care</p>
                  </div>
                </Link>
                <Link href="/wellness/yoga" className="flex items-center p-4 bg-soft/20 rounded-lg hover:bg-soft/30 transition-colors">
                  <Brain className="w-6 h-6 text-accent mr-4" />
                  <div>
                    <h4 className="font-semibold text-dark">Therapeutic Activities</h4>
                    <p className="text-sm text-gray-600">Engaging activities for cognitive health</p>
                  </div>
                </Link>
                <Link href="/wellness/support" className="flex items-center p-4 bg-soft/20 rounded-lg hover:bg-soft/30 transition-colors">
                  <Users className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <h4 className="font-semibold text-dark">Support Groups</h4>
                    <p className="text-sm text-gray-600">Connect with other caregivers</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <Link href="/patients/add" className="w-full btn-primary text-center block">
                  Add New Patient
                </Link>
                <Link href="/reports/export" className="w-full btn-secondary text-center block">
                  Export Reports
                </Link>
                <Link href="/wellness/reminders" className="w-full border border-primary text-primary text-center block py-2 rounded-lg hover:bg-primary/5 transition-colors">
                  Set Reminders
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
