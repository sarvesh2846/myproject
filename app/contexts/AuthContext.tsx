'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import Cookies from 'js-cookie'

interface User {
  id: string
  role: 'patient' | 'guardian' | 'doctor' | 'faculty' | 'admin'
  name: string
  email: string
  language: string
  verified: boolean
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: string) => Promise<boolean>
  logout: () => void
  register: (userData: any) => Promise<boolean>
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = Cookies.get('auth-token')
    const userData = Cookies.get('user-data')
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error('Error parsing user data:', error)
        Cookies.remove('auth-token')
        Cookies.remove('user-data')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string, role: string): Promise<boolean> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock user data based on role
      const mockUser: User = {
        id: '1',
        role: role as User['role'],
        name: 'John Doe',
        email: email,
        language: 'en',
        verified: true
      }

      setUser(mockUser)
      Cookies.set('auth-token', 'mock-token', { expires: 7 })
      Cookies.set('user-data', JSON.stringify(mockUser), { expires: 7 })
      
      return true
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  const register = async (userData: any): Promise<boolean> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newUser: User = {
        id: Date.now().toString(),
        role: userData.role,
        name: userData.name,
        email: userData.email,
        language: userData.language || 'en',
        verified: false
      }

      setUser(newUser)
      Cookies.set('auth-token', 'mock-token', { expires: 7 })
      Cookies.set('user-data', JSON.stringify(newUser), { expires: 7 })
      
      return true
    } catch (error) {
      console.error('Registration error:', error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    Cookies.remove('auth-token')
    Cookies.remove('user-data')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
