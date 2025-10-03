'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  RotateCcw,
  ArrowRight, 
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Volume2
} from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function SpeechTestPage() {
  const { user } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [testStarted, setTestStarted] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [recordings, setRecordings] = useState<Record<string, Blob>>({})
  const [currentRecording, setCurrentRecording] = useState<Blob | null>(null)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
  const [audioChunks, setAudioChunks] = useState<Blob[]>([])
  const [showSkip, setShowSkip] = useState(false)

  const speechTests = [
    {
      id: 'reading',
      title: 'Reading Task',
      description: 'Please read the following passage clearly and at your normal pace.',
      timeLimit: 60,
      text: 'The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is commonly used for typing practice.',
      instruction: 'Read the text below aloud into your microphone.'
    },
    {
      id: 'picture_description',
      title: 'Picture Description',
      description: 'Look at the image below and describe what you see in detail.',
      timeLimit: 90,
      image: '/images/scene.jpg',
      instruction: 'Describe everything you see in the picture in as much detail as possible.'
    },
    {
      id: 'storytelling',
      title: 'Storytelling Task',
      description: 'Tell me about a memorable event from your childhood or a recent vacation.',
      timeLimit: 120,
      instruction: 'Share a story about a memorable experience. Speak naturally and include details about what happened, when it occurred, and how you felt.'
    },
    {
      id: 'word_fluency',
      title: 'Word Fluency Test',
      description: 'Name as many animals as you can in one minute.',
      timeLimit: 60,
      instruction: 'Name as many different animals as you can think of. Don\'t worry about repeating yourself, just keep going.'
    }
  ]

  const [currentTest, setCurrentTest] = useState(speechTests[0])
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [testResults, setTestResults] = useState<Record<string, any>>({})

  const audioRef = useRef<HTMLAudioElement>(null)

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
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      setMediaRecorder(recorder)
      
      recorder.ondataavailable = (event) => {
        setAudioChunks(prev => [...prev, event.data])
      }
      
      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' })
        setCurrentRecording(audioBlob)
        setRecordings(prev => ({
          ...prev,
          [currentTest.id]: audioBlob
        }))
      }
      
      setTestStarted(true)
      setTimeRemaining(currentTest.timeLimit)
      setShowSkip(true)
      toast.success('Test started! Microphone access granted.')
    } catch (error) {
      toast.error('Microphone access denied. Please allow microphone access to continue.')
    }
  }

  const startRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'inactive') {
      setAudioChunks([])
      mediaRecorder.start()
      setIsRecording(true)
      toast.success('Recording started')
    }
  }

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop()
      setIsRecording(false)
      toast.success('Recording stopped')
    }
  }

  const playRecording = () => {
    if (currentRecording && audioRef.current) {
      const audioUrl = URL.createObjectURL(currentRecording)
      audioRef.current.src = audioUrl
      audioRef.current.play()
    }
  }

  const handleTimeUp = () => {
    if (isRecording) {
      stopRecording()
    }
    toast.error('Time\'s up! Moving to next test.')
    handleNext()
  }

  const handleNext = () => {
    // Save current test results
    setTestResults(prev => ({
      ...prev,
      [currentTest.id]: {
        recording: recordings[currentTest.id],
        timeSpent: currentTest.timeLimit - timeRemaining,
        completed: true
      }
    }))

    if (currentStep < speechTests.length - 1) {
      setCurrentStep(prev => prev + 1)
      setCurrentTest(speechTests[currentStep + 1])
      setTimeRemaining(speechTests[currentStep + 1].timeLimit)
      setCurrentRecording(null)
    } else {
      // Test completed
      handleTestComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
      setCurrentTest(speechTests[currentStep - 1])
      setTimeRemaining(speechTests[currentStep - 1].timeLimit)
      setCurrentRecording(recordings[speechTests[currentStep - 1].id] || null)
    }
  }

  const handleSkip = () => {
    toast('Skipping this test. You can return to it later.', {
      icon: '⚠️',
    })
    handleNext()
  }

  const handleTestComplete = () => {
    setTestStarted(false)
    toast.success('Speech test completed! Processing results...')
    // Redirect to results page
    setTimeout(() => {
      window.location.href = '/tests/results'
    }, 2000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mic className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-3xl font-bold text-dark mb-4">
              Speech Analysis Test
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              This test analyzes your speech patterns, fluency, and language complexity 
              to assess cognitive function. You'll need a microphone for this test.
            </p>
          </div>

          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-dark mb-4">Test Overview</h2>
            <div className="space-y-3">
              {speechTests.map((test, index) => (
                <div key={test.id} className="flex items-center p-3 bg-soft/20 rounded-lg">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                    <span className="text-sm font-semibold text-accent">{index + 1}</span>
                  </div>
                  <div>
                    <div className="font-medium text-dark">{test.title}</div>
                    <div className="text-sm text-gray-600">{test.description}</div>
                  </div>
                  <div className="ml-auto text-sm text-gray-500">
                    {Math.floor(test.timeLimit / 60)} min
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card mb-8">
            <h3 className="text-lg font-semibold text-dark mb-4">Important Notes</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5" />
                <span>Ensure you have a working microphone</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5" />
                <span>Find a quiet environment to minimize background noise</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5" />
                <span>Speak clearly and at your normal pace</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5" />
                <span>Don't worry about perfect pronunciation - speak naturally</span>
              </li>
            </ul>
          </div>

          <div className="flex justify-center space-x-4">
            <Link 
              href="/dashboard/patient"
              className="btn-secondary px-6 py-3"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </Link>
            <button
              onClick={startTest}
              className="btn-primary px-6 py-3"
            >
              <Mic className="w-5 h-5 mr-2" />
              Start Speech Test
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
              <div className="text-2xl font-bold text-accent">
                {formatTime(timeRemaining)}
              </div>
              <div className="text-sm text-gray-600">Time Remaining</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-1000"
              style={{ width: `${((currentTest.timeLimit - timeRemaining) / currentTest.timeLimit) * 100}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Step {currentStep + 1} of {speechTests.length}</span>
            <span>{Math.round(((currentTest.timeLimit - timeRemaining) / currentTest.timeLimit) * 100)}% Complete</span>
          </div>
        </div>

        {/* Test Content */}
        <div className="card">
          <div className="space-y-6">
            {/* Instruction */}
            <div className="p-4 bg-accent/10 rounded-lg">
              <h3 className="font-semibold text-dark mb-2">Instructions:</h3>
              <p className="text-gray-700">{currentTest.instruction}</p>
            </div>

            {/* Reading Text */}
            {currentTest.text && (
              <div className="p-6 bg-soft/20 rounded-lg">
                <h3 className="font-semibold text-dark mb-3">Text to Read:</h3>
                <div className="text-lg text-gray-700 leading-relaxed">
                  "{currentTest.text}"
                </div>
              </div>
            )}

            {/* Picture */}
            {currentTest.image && (
              <div className="p-6 bg-soft/20 rounded-lg">
                <h3 className="font-semibold text-dark mb-3">Picture to Describe:</h3>
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">Image placeholder</span>
                </div>
              </div>
            )}

            {/* Recording Controls */}
            <div className="p-6 bg-soft/20 rounded-lg">
              <h3 className="font-semibold text-dark mb-4">Recording Controls:</h3>
              <div className="flex items-center justify-center space-x-4">
                <button
                  onClick={startRecording}
                  disabled={isRecording}
                  className="flex items-center px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Mic className="w-5 h-5 mr-2" />
                  Start Recording
                </button>
                
                <button
                  onClick={stopRecording}
                  disabled={!isRecording}
                  className="flex items-center px-6 py-3 bg-danger text-white rounded-lg hover:bg-danger/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <MicOff className="w-5 h-5 mr-2" />
                  Stop Recording
                </button>
                
                {currentRecording && (
                  <button
                    onClick={playRecording}
                    className="flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Volume2 className="w-5 h-5 mr-2" />
                    Play Recording
                  </button>
                )}
              </div>
              
              {isRecording && (
                <div className="mt-4 text-center">
                  <div className="flex items-center justify-center text-danger">
                    <div className="w-3 h-3 bg-danger rounded-full mr-2 animate-pulse"></div>
                    Recording in progress...
                  </div>
                </div>
              )}
            </div>

            {/* Audio Player */}
            <audio ref={audioRef} controls className="w-full" />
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
                  Skip Test
                </button>
              )}
              <button
                onClick={handleNext}
                className="btn-primary px-6 py-3"
              >
                {currentStep === speechTests.length - 1 ? 'Complete Test' : 'Next'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
