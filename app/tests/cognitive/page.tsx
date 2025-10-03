'use client'

import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Zap
} from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function CognitiveTestPage() {
  const { user } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [testStarted, setTestStarted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [showSkip, setShowSkip] = useState(false)

  const testSteps = [
    {
      id: 'orientation',
      title: 'Orientation Questions',
      description: 'Please answer the following questions about time and place.',
      timeLimit: 60,
      questions: [
        {
          id: 'date',
          question: 'What is today\'s date?',
          type: 'text',
          options: null
        },
        {
          id: 'day',
          question: 'What day of the week is it?',
          type: 'select',
          options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        },
        {
          id: 'season',
          question: 'What season is it?',
          type: 'select',
          options: ['Spring', 'Summer', 'Fall', 'Winter']
        }
      ]
    },
    {
      id: 'memory',
      title: 'Memory Test',
      description: 'I will read you a list of words. Please repeat them back to me, then remember them for later.',
      timeLimit: 120,
      words: ['Apple', 'Table', 'Penny', 'House', 'Tree'],
      questions: [
        {
          id: 'immediate_recall',
          question: 'Please repeat the words I just read to you:',
          type: 'text',
          instruction: 'Type all the words you remember, separated by commas'
        }
      ]
    },
    {
      id: 'attention',
      title: 'Attention Test',
      description: 'I will say a series of numbers. Please repeat them back to me.',
      timeLimit: 90,
      questions: [
        {
          id: 'digit_span_forward',
          question: 'Repeat these numbers: 3-7-1-9',
          type: 'text',
          correct: '3-7-1-9'
        },
        {
          id: 'digit_span_backward',
          question: 'Now repeat these numbers backwards: 8-2-6-4',
          type: 'text',
          correct: '4-6-2-8'
        }
      ]
    },
    {
      id: 'language',
      title: 'Language Test',
      description: 'Please complete the following language tasks.',
      timeLimit: 120,
      questions: [
        {
          id: 'naming',
          question: 'What is this object called?',
          type: 'image',
          image: '/images/clock.jpg',
          correct: 'clock'
        },
        {
          id: 'repetition',
          question: 'Please repeat this sentence: "The quick brown fox jumps over the lazy dog."',
          type: 'text',
          correct: 'The quick brown fox jumps over the lazy dog.'
        }
      ]
    },
    {
      id: 'visuospatial',
      title: 'Visuospatial Test',
      description: 'Please draw a clock showing 3:45.',
      timeLimit: 180,
      questions: [
        {
          id: 'clock_drawing',
          question: 'Draw a clock with hands showing 3:45',
          type: 'drawing',
          instruction: 'Use the drawing tool below to create a clock'
        }
      ]
    }
  ]

  const [currentTest, setCurrentTest] = useState(testSteps[0])
  const [testResults, setTestResults] = useState<Record<string, any>>({})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (testStarted && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleTimeUp()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [testStarted, timeRemaining])

  const startTest = async () => {
    setIsLoading(true)
    // Simulate loading time
    await new Promise(resolve => setTimeout(resolve, 2000))
    setTestStarted(true)
    setTimeRemaining(currentTest.timeLimit)
    setShowSkip(true)
    setIsLoading(false)
    toast.success('Test started! Good luck!')
  }

  const handleTimeUp = () => {
    toast.error('Time\'s up! Moving to next question.')
    handleNext()
  }

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleNext = () => {
    // Save current test results
    setTestResults(prev => ({
      ...prev,
      [currentTest.id]: {
        answers,
        timeSpent: currentTest.timeLimit - timeRemaining,
        completed: true
      }
    }))

    if (currentStep < testSteps.length - 1) {
      setCurrentStep(prev => prev + 1)
      setCurrentTest(testSteps[currentStep + 1])
      setAnswers({})
      setTimeRemaining(testSteps[currentStep + 1].timeLimit)
    } else {
      // Test completed
      handleTestComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
      setCurrentTest(testSteps[currentStep - 1])
      setAnswers({})
      setTimeRemaining(testSteps[currentStep - 1].timeLimit)
    }
  }

  const handleSkip = () => {
    toast('Skipping this test. You can return to it later.', {
      icon: '⚠️',
    })
    handleNext()
  }

  const handleTestComplete = async () => {
    setTestStarted(false)
    setIsLoading(true)
    toast.success('Test completed! Processing results...')
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsLoading(false)
    // Redirect to results page
    window.location.href = '/tests/results'
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const renderQuestion = (question: any) => {
    switch (question.type) {
      case 'text':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-dark">
              {question.question}
            </label>
            <input
              type="text"
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(question.id, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Type your answer here..."
            />
          </div>
        )

      case 'select':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-dark">
              {question.question}
            </label>
            <select
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(question.id, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Select an option</option>
              {question.options?.map((option: string) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        )

      case 'image':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-dark">
              {question.question}
            </label>
            <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
              <span className="text-gray-500">Image placeholder</span>
            </div>
            <input
              type="text"
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(question.id, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="What do you see in the image?"
            />
          </div>
        )

      case 'drawing':
        return (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-dark">
              {question.question}
            </label>
            <div className="w-full h-64 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Brain className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Drawing canvas would be here</p>
                <p className="text-sm text-gray-400">Use your mouse or touch to draw</p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (isLoading) {
    return <LoadingSpinner text="Preparing your cognitive assessment..." fullScreen />
  }

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-dark mb-4 animate-slide-up">
              Cognitive Assessment
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-slide-up" style={{animationDelay: '0.2s'}}>
              This comprehensive cognitive test will assess your memory, attention, 
              language, and visuospatial abilities. The test takes approximately 10-15 minutes.
            </p>
          </div>

          <div className="card mb-8 animate-slide-up" style={{animationDelay: '0.4s'}}>
            <h2 className="text-xl font-semibold text-dark mb-4">Test Overview</h2>
            <div className="space-y-3">
              {testSteps.map((step, index) => (
                <div key={step.id} className="flex items-center p-3 bg-soft/20 rounded-lg hover:bg-soft/30 transition-colors group animate-fade-in" style={{animationDelay: `${0.6 + index * 0.1}s`}}>
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors">
                    <span className="text-sm font-semibold text-primary">{index + 1}</span>
                  </div>
                  <div>
                    <div className="font-medium text-dark group-hover:text-primary transition-colors">{step.title}</div>
                    <div className="text-sm text-gray-600">{step.description}</div>
                  </div>
                  <div className="ml-auto text-sm text-gray-500 group-hover:text-primary transition-colors">
                    {Math.floor(step.timeLimit / 60)} min
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card mb-8 animate-slide-up" style={{animationDelay: '1s'}}>
            <h3 className="text-lg font-semibold text-dark mb-4">Important Notes</h3>
            <ul className="space-y-2 text-gray-600">
              {[
                'Find a quiet environment with minimal distractions',
                'Ensure you have a stable internet connection',
                'Take your time and answer honestly',
                'You can skip questions if needed, but this may affect accuracy'
              ].map((note, index) => (
                <li key={index} className="flex items-start animate-fade-in" style={{animationDelay: `${1.2 + index * 0.1}s`}}>
                  <CheckCircle className="w-5 h-5 text-primary mr-2 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center space-x-4 animate-slide-up" style={{animationDelay: '1.6s'}}>
            <Link 
              href="/dashboard/patient"
              className="btn-secondary px-6 py-3 hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </Link>
            <button
              onClick={startTest}
              disabled={isLoading}
              className="btn-primary px-6 py-3 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Starting...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 mr-2" />
                  Start Test
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Header */}
        <div className="card mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-dark">{currentTest.title}</h1>
              <p className="text-gray-600">{currentTest.description}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">
                {formatTime(timeRemaining)}
              </div>
              <div className="text-sm text-gray-600">Time Remaining</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-1000"
              style={{ width: `${((currentTest.timeLimit - timeRemaining) / currentTest.timeLimit) * 100}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Step {currentStep + 1} of {testSteps.length}</span>
            <span>{Math.round(((currentTest.timeLimit - timeRemaining) / currentTest.timeLimit) * 100)}% Complete</span>
          </div>
        </div>

        {/* Test Content */}
        <div className="card">
          <div className="space-y-6">
            {currentTest.questions?.map((question, index) => (
              <div key={question.id} className="p-6 bg-soft/20 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-dark">
                    Question {index + 1}
                  </h3>
                  {showSkip && (
                    <button
                      onClick={handleSkip}
                      className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
                    >
                      <AlertCircle className="w-4 h-4 mr-1" />
                      Skip
                    </button>
                  )}
                </div>
                {renderQuestion(question)}
              </div>
            ))}

            {currentTest.words && (
              <div className="p-6 bg-accent/10 rounded-lg">
                <h3 className="text-lg font-semibold text-dark mb-4">Words to Remember</h3>
                <div className="flex flex-wrap gap-2">
                  {currentTest.words.map((word, index) => (
                    <span key={index} className="px-3 py-1 bg-white rounded-full text-dark font-medium">
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="btn-secondary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Previous
            </button>
            
            <div className="flex space-x-3">
              {showSkip && (
                <button
                  onClick={handleSkip}
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Skip Question
                </button>
              )}
              <button
                onClick={handleNext}
                className="btn-primary px-6 py-3"
              >
                {currentStep === testSteps.length - 1 ? 'Complete Test' : 'Next'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
