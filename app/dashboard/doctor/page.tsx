'use client'

import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Stethoscope, 
  Users, 
  AlertCircle, 
  TrendingUp, 
  FileText,
  Brain,
  Calendar,
  BarChart3,
  Clock,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'

export default function DoctorDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('patients')

  const patients = [
    {
      id: 1,
      name: 'John Smith',
      age: 72,
      lastVisit: '2024-01-15',
      riskLevel: 'Low',
      score: 85,
      status: 'stable',
      nextAppointment: '2024-02-15'
    },
    {
      id: 2,
      name: 'Mary Johnson',
      age: 68,
      lastVisit: '2024-01-12',
      riskLevel: 'Mild',
      score: 72,
      status: 'declining',
      nextAppointment: '2024-01-25'
    },
    {
      id: 3,
      name: 'Robert Davis',
      age: 75,
      lastVisit: '2024-01-10',
      riskLevel: 'Moderate',
      score: 58,
      status: 'declining',
      nextAppointment: '2024-01-20'
    }
  ]

  const urgentCases = [
    {
      id: 1,
      patient: 'Robert Davis',
      issue: 'Significant cognitive decline detected',
      priority: 'high',
      date: '2024-01-14'
    },
    {
      id: 2,
      patient: 'Mary Johnson',
      issue: 'Memory test scores declining',
      priority: 'medium',
      date: '2024-01-13'
    }
  ]

  const upcomingAppointments = [
    {
      id: 1,
      patient: 'John Smith',
      time: '10:00 AM',
      date: '2024-01-20',
      type: 'Follow-up'
    },
    {
      id: 2,
      patient: 'Mary Johnson',
      time: '2:00 PM',
      date: '2024-01-20',
      type: 'Assessment'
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
            Clinical Dashboard
          </h1>
          <p className="text-gray-600">
            Monitor patient cognitive health and manage clinical assessments
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">{patients.length}</div>
            <div className="text-sm text-gray-600">Active Patients</div>
          </div>
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <AlertCircle className="w-8 h-8 text-danger" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">{urgentCases.length}</div>
            <div className="text-sm text-gray-600">Urgent Cases</div>
          </div>
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <Calendar className="w-8 h-8 text-accent" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">{upcomingAppointments.length}</div>
            <div className="text-sm text-gray-600">Today's Appointments</div>
          </div>
          <div className="card text-center">
            <div className="flex justify-center mb-3">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-dark mb-1">24</div>
            <div className="text-sm text-gray-600">Tests Reviewed</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'patients', label: 'Patients', icon: <Users className="w-5 h-5" /> },
                { id: 'urgent', label: 'Urgent Cases', icon: <AlertCircle className="w-5 h-5" /> },
                { id: 'appointments', label: 'Appointments', icon: <Calendar className="w-5 h-5" /> },
                { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> }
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
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-dark">Patient List</h3>
              <Link href="/patients/add" className="text-primary hover:text-accent font-medium">
                + Add Patient
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-dark">Patient</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Age</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Last Visit</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Risk Level</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Score</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-dark">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id} className="border-b border-gray-100 hover:bg-soft/20">
                      <td className="py-4 px-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                            <Users className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium text-dark">{patient.name}</div>
                            <div className="text-sm text-gray-600">ID: {patient.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-dark">{patient.age}</td>
                      <td className="py-4 px-4 text-gray-600">{patient.lastVisit}</td>
                      <td className="py-4 px-4">
                        <span className={`text-sm px-2 py-1 rounded-full ${getRiskColor(patient.riskLevel)}`}>
                          {patient.riskLevel}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-dark font-semibold">{patient.score}</td>
                      <td className="py-4 px-4">
                        <span className={`capitalize ${getStatusColor(patient.status)}`}>
                          {patient.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <Link 
                            href={`/patients/${patient.id}`}
                            className="text-primary hover:text-accent text-sm font-medium"
                          >
                            View
                          </Link>
                          <Link 
                            href={`/patients/${patient.id}/reports`}
                            className="text-accent hover:text-primary text-sm font-medium"
                          >
                            Report
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'urgent' && (
          <div className="card">
            <h3 className="text-xl font-semibold text-dark mb-6">Urgent Cases</h3>
            <div className="space-y-4">
              {urgentCases.map((case_) => (
                <div key={case_.id} className="p-4 bg-soft/20 rounded-lg border-l-4 border-danger">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <AlertCircle className="w-5 h-5 text-danger mr-3 mt-1" />
                      <div>
                        <div className="font-semibold text-dark">{case_.patient}</div>
                        <div className="text-sm text-gray-600 mb-1">{case_.issue}</div>
                        <div className="text-xs text-gray-500">{case_.date}</div>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(case_.priority)}`}>
                      {case_.priority}
                    </div>
                  </div>
                  <div className="mt-3 flex space-x-2">
                    <Link 
                      href={`/patients/${case_.id}`}
                      className="btn-primary text-sm px-3 py-1"
                    >
                      Review Case
                    </Link>
                    <Link 
                      href={`/patients/${case_.id}/referral`}
                      className="btn-secondary text-sm px-3 py-1"
                    >
                      Create Referral
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Today's Appointments</h3>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 bg-soft/20 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                        <Calendar className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <div className="font-medium text-dark">{appointment.patient}</div>
                        <div className="text-sm text-gray-600">{appointment.type}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-dark">{appointment.time}</div>
                      <div className="text-sm text-gray-600">{appointment.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <Link href="/appointments/schedule" className="w-full btn-primary text-center block">
                  Schedule Appointment
                </Link>
                <Link href="/patients/add" className="w-full btn-secondary text-center block">
                  Add New Patient
                </Link>
                <Link href="/reports/export" className="w-full border border-primary text-primary text-center block py-2 rounded-lg hover:bg-primary/5 transition-colors">
                  Export Reports
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Patient Risk Distribution</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Low Risk</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <div className="bg-primary h-2 rounded-full" style={{width: '60%'}}></div>
                    </div>
                    <span className="text-sm font-semibold">60%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Mild Risk</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <div className="bg-warn h-2 rounded-full" style={{width: '25%'}}></div>
                    </div>
                    <span className="text-sm font-semibold">25%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Moderate Risk</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <div className="bg-danger h-2 rounded-full" style={{width: '15%'}}></div>
                    </div>
                    <span className="text-sm font-semibold">15%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-dark mb-6">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-soft/20 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <div>
                    <div className="text-sm font-medium text-dark">Test completed by John Smith</div>
                    <div className="text-xs text-gray-600">2 hours ago</div>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-soft/20 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-danger mr-3" />
                  <div>
                    <div className="text-sm font-medium text-dark">Alert: Mary Johnson declining</div>
                    <div className="text-xs text-gray-600">4 hours ago</div>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-soft/20 rounded-lg">
                  <FileText className="w-5 h-5 text-accent mr-3" />
                  <div>
                    <div className="text-sm font-medium text-dark">Report generated for Robert Davis</div>
                    <div className="text-xs text-gray-600">1 day ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
