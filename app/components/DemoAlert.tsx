'use client'

import React, { useState, useEffect } from 'react'
import { 
  AlertCircle, 
  X, 
  Play, 
  Pause, 
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Info,
  Brain,
  Mic,
  Image,
  Clock
} from 'lucide-react'

interface DemoAlertProps {
  type: 'navigation' | 'test' | 'feature' | 'tip'
  title: string
  message: string
  action?: string
  onAction?: () => void
  onSkip?: () => void
  onClose?: () => void
  autoClose?: boolean
  duration?: number
}

export default function DemoAlert({
  type,
  title,
  message,
  action,
  onAction,
  onSkip,
  onClose,
  autoClose = true,
  duration = 5000
}: DemoAlertProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(duration / 1000)

  useEffect(() => {
    if (!autoClose || isPaused) return

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setIsVisible(false)
          onClose?.()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [autoClose, isPaused, onClose])

  const getIcon = () => {
    switch (type) {
      case 'navigation':
        return <ArrowRight className="w-5 h-5 text-primary" />
      case 'test':
        return <Brain className="w-5 h-5 text-accent" />
      case 'feature':
        return <Info className="w-5 h-5 text-primary" />
      case 'tip':
        return <CheckCircle className="w-5 h-5 text-accent" />
      default:
        return <AlertCircle className="w-5 h-5 text-primary" />
    }
  }

  const getBackgroundColor = () => {
    switch (type) {
      case 'navigation':
        return 'bg-primary/10 border-primary/20'
      case 'test':
        return 'bg-accent/10 border-accent/20'
      case 'feature':
        return 'bg-primary/10 border-primary/20'
      case 'tip':
        return 'bg-accent/10 border-accent/20'
      default:
        return 'bg-primary/10 border-primary/20'
    }
  }

  const getTextColor = () => {
    switch (type) {
      case 'navigation':
        return 'text-primary'
      case 'test':
        return 'text-accent'
      case 'feature':
        return 'text-primary'
      case 'tip':
        return 'text-accent'
      default:
        return 'text-primary'
    }
  }

  if (!isVisible) return null

  return (
    <div className={`fixed top-4 right-4 z-50 max-w-sm w-full ${getBackgroundColor()} border rounded-lg shadow-lg animate-slide-up bg-white/95 backdrop-blur-sm`}>
      <div className="p-4">
        <div className="flex items-start">
          <div className={`flex-shrink-0 mr-3 ${getTextColor()}`}>
            {getIcon()}
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-dark mb-1">
              {title}
            </h4>
            <p className="text-sm text-gray-700 mb-3 font-medium">
              {message}
            </p>
            
            {/* Progress Bar */}
            {autoClose && (
              <div className="w-full bg-gray-200 rounded-full h-1 mb-3">
                <div 
                  className={`h-1 rounded-full transition-all duration-1000 ${getTextColor().replace('text-', 'bg-')}`}
                  style={{ width: `${(timeRemaining / (duration / 1000)) * 100}%` }}
                ></div>
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                {onAction && action && (
                  <button
                    onClick={onAction}
                    className={`text-xs px-3 py-1 rounded-full border-2 ${getTextColor()} border-current hover:bg-current hover:text-white transition-colors font-medium`}
                  >
                    {action}
                  </button>
                )}
                
                {onSkip && (
                  <button
                    onClick={onSkip}
                    className="text-xs px-3 py-1 rounded-full border-2 border-gray-400 text-gray-700 hover:bg-gray-100 transition-colors font-medium"
                  >
                    Skip
                  </button>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                {autoClose && (
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    className="text-xs text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                  </button>
                )}
                
                <button
                  onClick={() => {
                    setIsVisible(false)
                    onClose?.()
                  }}
                  className="text-xs text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Demo Alert Manager Component
export function DemoAlertManager() {
  const [alerts, setAlerts] = useState<Array<{
    id: string
    type: 'navigation' | 'test' | 'feature' | 'tip'
    title: string
    message: string
    action?: string
    onAction?: () => void
    onSkip?: () => void
    autoClose?: boolean
    duration?: number
  }>>([])

  const [currentAlertIndex, setCurrentAlertIndex] = useState(0)

  // Demo alerts sequence
  const demoAlerts = [
    {
      id: 'welcome',
      type: 'feature' as const,
      title: 'Welcome to BrainWarrior AI!',
      message: 'This is a demo of our BrainWarrior AI-powered dementia detection tool. Let me show you around.',
      action: 'Start Tour',
      onAction: () => {
        console.log('Starting tour...')
        showNextAlert()
      },
      onSkip: () => showNextAlert(),
      autoClose: false
    },
    {
      id: 'navigation',
      type: 'navigation' as const,
      title: 'Navigation Help',
      message: 'Use the navigation menu to access different sections. The dashboard shows your test results and progress.',
      action: 'Got it',
      onAction: () => showNextAlert(),
      onSkip: () => showNextAlert(),
      autoClose: true,
      duration: 8000
    },
    {
      id: 'tests',
      type: 'test' as const,
      title: 'Cognitive Tests',
      message: 'Take our comprehensive cognitive assessments to evaluate your brain health. Tests include memory, attention, and language tasks.',
      action: 'Try Test',
      onAction: () => {
        window.location.href = '/tests/cognitive'
      },
      onSkip: () => showNextAlert(),
      autoClose: true,
      duration: 10000
    },
    {
      id: 'speech',
      type: 'test' as const,
      title: 'Speech Analysis',
      message: 'Our BrainWarrior AI analyzes your speech patterns to detect subtle changes that may indicate cognitive decline.',
      action: 'Learn More',
      onAction: () => {
        window.location.href = '/tests/speech'
      },
      onSkip: () => showNextAlert(),
      autoClose: true,
      duration: 8000
    },
    {
      id: 'wellness',
      type: 'tip' as const,
      title: 'Wellness Tips',
      message: 'Check out our wellness section for brain health tips, yoga videos, and motivational content.',
      action: 'Explore',
      onAction: () => {
        window.location.href = '/wellness'
      },
      onSkip: () => showNextAlert(),
      autoClose: true,
      duration: 8000
    },
    {
      id: 'results',
      type: 'feature' as const,
      title: 'Detailed Results',
      message: 'Get comprehensive reports with BrainWarrior AI-powered insights and personalized recommendations for your brain health.',
      action: 'View Results',
      onAction: () => {
        window.location.href = '/tests/results'
      },
      onSkip: () => showNextAlert(),
      autoClose: true,
      duration: 8000
    }
  ]

  const showNextAlert = () => {
    setCurrentAlertIndex(prev => {
      const nextIndex = prev + 1
      if (nextIndex < demoAlerts.length) {
        return nextIndex
      }
      return 0 // Loop back to start
    })
  }

  const showPreviousAlert = () => {
    setCurrentAlertIndex(prev => {
      const prevIndex = prev - 1
      if (prevIndex >= 0) {
        return prevIndex
      }
      return demoAlerts.length - 1 // Loop to end
    })
  }

  const closeAlert = () => {
    setCurrentAlertIndex(prev => (prev + 1) % demoAlerts.length)
  }

  const startDemo = () => {
    setCurrentAlertIndex(0)
  }

  const stopDemo = () => {
    setCurrentAlertIndex(-1)
  }

  // Auto-start demo after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      startDemo()
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (currentAlertIndex < 0 || currentAlertIndex >= demoAlerts.length) {
    return null
  }

  const currentAlert = demoAlerts[currentAlertIndex]

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <DemoAlert
        type={currentAlert.type}
        title={currentAlert.title}
        message={currentAlert.message}
        action={currentAlert.action}
        onAction={currentAlert.onAction}
        onSkip={currentAlert.onSkip}
        onClose={closeAlert}
        autoClose={currentAlert.autoClose}
        duration={currentAlert.duration}
      />
      
      {/* Demo Controls */}
      <div className="mt-4 flex space-x-2">
        <button
          onClick={showPreviousAlert}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Previous"
        >
          <ArrowLeft className="w-4 h-4 text-gray-600" />
        </button>
        
        <button
          onClick={showNextAlert}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Next"
        >
          <ArrowRight className="w-4 h-4 text-gray-600" />
        </button>
        
        <button
          onClick={stopDemo}
          className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
          title="Stop Demo"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>
      </div>
    </div>
  )
}
