'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '../contexts/AuthContext'
import { Brain, Eye, EyeOff, Stethoscope, Users, BarChart3, Shield } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'patient'
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login, user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const role = searchParams.get('role')
    if (role) {
      setFormData(prev => ({ ...prev, role }))
    }
  }, [searchParams])

  useEffect(() => {
    if (user) {
      const dashboardPath = getDashboardPath(user.role)
      router.push(dashboardPath)
    }
  }, [user, router])

  const getDashboardPath = (role: string) => {
    switch (role) {
      case 'doctor':
        return '/dashboard/doctor'
      case 'faculty':
        return '/dashboard/faculty'
      case 'guardian':
        return '/dashboard/guardian'
      case 'admin':
        return '/dashboard/admin'
      default:
        return '/dashboard/patient'
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'doctor':
        return <Stethoscope className="w-6 h-6" />
      case 'faculty':
        return <BarChart3 className="w-6 h-6" />
      case 'guardian':
        return <Users className="w-6 h-6" />
      case 'admin':
        return <Shield className="w-6 h-6" />
      default:
        return <Users className="w-6 h-6" />
    }
  }

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'doctor':
        return 'Access patient screening results and clinical tools'
      case 'faculty':
        return 'Research access to anonymized data and analytics'
      case 'guardian':
        return 'Monitor your loved one\'s cognitive health'
      case 'admin':
        return 'System administration and user management'
      default:
        return 'Take cognitive screening tests and track your health'
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const success = await login(formData.email, formData.password, formData.role)
      if (success) {
        toast.success('Login successful!')
        const dashboardPath = getDashboardPath(formData.role)
        router.push(dashboardPath)
      } else {
        toast.error('Invalid credentials. Please try again.')
      }
    } catch (error) {
      toast.error('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const roles = [
    { value: 'patient', label: 'Patient', icon: <Users className="w-5 h-5" /> },
    { value: 'guardian', label: 'Guardian', icon: <Users className="w-5 h-5" /> },
    { value: 'doctor', label: 'Doctor', icon: <Stethoscope className="w-5 h-5" /> },
    { value: 'faculty', label: 'Faculty', icon: <BarChart3 className="w-5 h-5" /> },
    { value: 'admin', label: 'Admin', icon: <Shield className="w-5 h-5" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft/30 to-white flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
              <Brain className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-dark mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-600">
            Sign in to your BrainWarrior AI account
          </p>
        </div>

        {/* Form Container */}
        <div className="form-container p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-dark mb-4">
                Select Your Role
              </label>
              <div className="space-y-3">
                {roles.map((role) => (
                  <label
                    key={role.value}
                    className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-sm ${
                      formData.role === role.value
                        ? 'border-primary bg-primary/5 shadow-sm'
                        : 'border-gray-200 hover:border-primary/50 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={formData.role === role.value}
                      onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                      className="sr-only"
                    />
                    <div className="flex items-start w-full">
                      <div className={`mr-4 mt-0.5 ${
                        formData.role === role.value ? 'text-primary' : 'text-gray-400'
                      }`}>
                        {role.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-dark mb-1">{role.label}</div>
                        <div className="text-sm text-gray-600 leading-relaxed">
                          {getRoleDescription(role.value)}
                        </div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-dark mb-3">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="form-input w-full"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-dark mb-3">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="form-input w-full pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center justify-center"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-600 hover:text-primary transition-colors" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-600 hover:text-primary transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </div>

            {/* Demo Credentials */}
            <div className="bg-soft/30 rounded-lg p-5 border border-gray-200">
              <h4 className="text-sm font-semibold text-dark mb-3">Demo Credentials:</h4>
              <div className="text-xs text-gray-600 space-y-2">
                <div className="flex justify-between items-center">
                  <span><strong>Patient:</strong></span>
                  <span>patient@demo.com / password123</span>
                </div>
                <div className="flex justify-between items-center">
                  <span><strong>Doctor:</strong></span>
                  <span>doctor@demo.com / password123</span>
                </div>
                <div className="flex justify-between items-center">
                  <span><strong>Guardian:</strong></span>
                  <span>guardian@demo.com / password123</span>
                </div>
                <div className="flex justify-between items-center">
                  <span><strong>Faculty:</strong></span>
                  <span>faculty@demo.com / password123</span>
                </div>
              </div>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center pt-4 border-t border-gray-200">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link href="/register" className="text-primary hover:text-accent font-medium transition-colors">
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
