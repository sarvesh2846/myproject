'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '../contexts/AuthContext'
import { 
  Brain, 
  Menu, 
  X, 
  User, 
  LogOut, 
  Home,
  Stethoscope,
  Users,
  Shield,
  BarChart3
} from 'lucide-react'
import LanguageToggle, { LanguageToggleCompact } from './LanguageToggle'

export default function Navigation() {
  const { user, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'doctor':
        return <Stethoscope className="w-5 h-5" />
      case 'faculty':
        return <BarChart3 className="w-5 h-5" />
      case 'guardian':
        return <Users className="w-5 h-5" />
      case 'admin':
        return <Shield className="w-5 h-5" />
      default:
        return <User className="w-5 h-5" />
    }
  }

  const getRoleDashboard = (role: string) => {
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

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
                  <div className="flex items-center">
                    <Link href="/" className="flex items-center space-x-2 group">
                      <Brain className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-xl font-bold text-dark group-hover:text-primary transition-colors">BrainWarrior AI</span>
                    </Link>
                  </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-dark hover:text-primary transition-all duration-300 hover:scale-105 flex items-center group">
              <Home className="w-5 h-5 inline mr-2 group-hover:scale-110 transition-transform" />
              Home
            </Link>
            <Link href="/about" className="text-dark hover:text-primary transition-all duration-300 hover:scale-105 relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/how-it-works" className="text-dark hover:text-primary transition-all duration-300 hover:scale-105 relative group">
              How It Works
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/wellness" className="text-dark hover:text-primary transition-all duration-300 hover:scale-105 relative group">
              Wellness
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            
            {/* Language Toggle */}
            <div className="hidden md:block">
              <LanguageToggle />
            </div>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link 
                  href={getRoleDashboard(user.role)}
                  className="flex items-center space-x-2 text-primary hover:text-accent transition-all duration-300 hover:scale-105 group"
                >
                  <div className="p-1 rounded group-hover:bg-primary/10 transition-colors">
                    {getRoleIcon(user.role)}
                  </div>
                  <span>Dashboard</span>
                </Link>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Welcome, {user.name}</span>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 text-gray-600 hover:text-danger transition-all duration-300 hover:scale-105 group"
                  >
                    <LogOut className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  href="/login" 
                  className="text-dark hover:text-primary transition-all duration-300 hover:scale-105 relative group"
                >
                  Login
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </Link>
                <Link 
                  href="/register" 
                  className="btn-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark hover:text-primary transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <Link 
                href="/" 
                className="block px-3 py-2 text-dark hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className="block px-3 py-2 text-dark hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/how-it-works" 
                className="block px-3 py-2 text-dark hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                How It Works
              </Link>
              <Link 
                href="/wellness" 
                className="block px-3 py-2 text-dark hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Wellness
              </Link>
              
              {/* Mobile Language Toggle */}
              <div className="px-3 py-2">
                <LanguageToggleCompact />
              </div>
              
              {user ? (
                <>
                  <Link 
                    href={getRoleDashboard(user.role)}
                    className="flex items-center px-3 py-2 text-primary hover:text-accent transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {getRoleIcon(user.role)}
                    <span className="ml-2">Dashboard</span>
                  </Link>
                  <div className="px-3 py-2 text-sm text-gray-600">
                    Welcome, {user.name}
                  </div>
                  <button
                    onClick={() => {
                      logout()
                      setIsOpen(false)
                    }}
                    className="flex items-center px-3 py-2 text-gray-600 hover:text-danger transition-colors"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    className="block px-3 py-2 text-dark hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    href="/register" 
                    className="block px-3 py-2 btn-primary text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
