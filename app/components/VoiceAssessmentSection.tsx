'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  RotateCcw,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Volume2,
  Brain,
  Clock,
  TrendingUp,
  Shield
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function VoiceAssessmentSection() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [recordings, setRecordings] = useState<Blob[]>([])
  const [currentRecording, setCurrentRecording] = useState<Blob | null>(null)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
  const [audioChunks, setAudioChunks] = useState<Blob[]>([])
  const [recordingTime, setRecordingTime] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [showDemo, setShowDemo] = useState(false)

  const audioRef = useRef<HTMLAudioElement>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const assessmentTasks = [
    {
      id: 'reading',
      title: 'Reading Task',
      description: 'Read the passage clearly and at your normal pace',
      timeLimit: 60,
      text: 'The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is commonly used for typing practice.',
      instruction: 'Read the text below aloud into your microphone.'
    },
    {
      id: 'picture_description',
      title: 'Picture Description',
      description: 'Describe what you see in the image in detail',
      timeLimit: 90,
      instruction: 'Look at the image and describe everything you see in as much detail as possible.'
    },
    {
      id: 'storytelling',
      title: 'Storytelling Task',
      description: 'Tell me about a memorable event from your life',
      timeLimit: 120,
      instruction: 'Share a story about a memorable experience. Include details about what happened, when it occurred, and how you felt.'
    }
  ]

  const [currentTask, setCurrentTask] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(assessmentTasks[0].timeLimit)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)
      intervalRef.current = interval
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRecording])

  const startRecording = async () => {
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
        setRecordings(prev => [...prev, audioBlob])
        toast.success('Recording completed!')
      }
      
      recorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      toast.success('Recording started!')
    } catch (error) {
      toast.error('Microphone access denied. Please allow microphone access to continue.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop()
      setIsRecording(false)
      toast.success('Recording stopped!')
    }
  }

  const playRecording = () => {
    if (currentRecording && audioRef.current) {
      const audioUrl = URL.createObjectURL(currentRecording)
      audioRef.current.src = audioUrl
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  const analyzeRecording = () => {
    setIsAnalyzing(true)
    toast.loading('Analyzing your speech patterns...', { duration: 3000 })
    
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false)
      setAnalysisComplete(true)
      toast.success('Analysis complete! Your speech patterns look healthy.')
    }, 3000)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const startDemo = () => {
    setShowDemo(true)
    setCurrentTask(0)
    setTimeRemaining(assessmentTasks[0].timeLimit)
  }

  const nextTask = () => {
    if (currentTask < assessmentTasks.length - 1) {
      setCurrentTask(currentTask + 1)
      setTimeRemaining(assessmentTasks[currentTask + 1].timeLimit)
      setCurrentRecording(null)
    } else {
      setShowDemo(false)
      analyzeRecording()
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <Mic className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            Voice Assessment Demo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience our AI-powered voice analysis technology. Record your speech 
            and get instant insights into your cognitive health patterns.
          </p>
        </div>

        {!showDemo ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Features */}
            <div className="space-y-8">
              <div className="card">
                <h3 className="text-2xl font-bold text-dark mb-6">How Voice Assessment Works</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: <Mic className="w-6 h-6 text-primary" />,
                      title: 'Record Your Speech',
                      description: 'Complete simple speaking tasks using your microphone'
                    },
                    {
                      icon: <Brain className="w-6 h-6 text-accent" />,
                      title: 'AI Analysis',
                      description: 'Our advanced algorithms analyze speech patterns and cognitive markers'
                    },
                    {
                      icon: <TrendingUp className="w-6 h-6 text-primary" />,
                      title: 'Get Results',
                      description: 'Receive detailed insights about your cognitive health status'
                    }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="p-3 rounded-xl bg-primary/10">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark mb-2">{feature.title}</h4>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card bg-gradient-to-r from-primary/5 to-accent/5">
                <h3 className="text-xl font-bold text-dark mb-4">What We Analyze</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-dark mb-2">Speech Patterns</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Speaking rate and rhythm</li>
                      <li>• Pause patterns</li>
                      <li>• Voice quality</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark mb-2">Language Analysis</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Vocabulary complexity</li>
                      <li>• Sentence structure</li>
                      <li>• Semantic coherence</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Demo Interface */}
            <div className="card">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-dark mb-2">Try Voice Assessment</h3>
                <p className="text-gray-600">Experience a quick demo of our voice analysis technology</p>
              </div>

              <div className="space-y-6">
                {/* Recording Controls */}
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <button
                      onClick={startRecording}
                      disabled={isRecording}
                      className="flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
                  </div>

                  {isRecording && (
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary mb-2">
                        {formatTime(recordingTime)}
                      </div>
                      <div className="flex items-center justify-center text-danger">
                        <div className="w-3 h-3 bg-danger rounded-full mr-2 animate-pulse"></div>
                        Recording in progress...
                      </div>
                    </div>
                  )}
                </div>

                {/* Playback Controls */}
                {currentRecording && (
                  <div className="text-center">
                    <button
                      onClick={playRecording}
                      className="flex items-center px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors mx-auto"
                    >
                      <Volume2 className="w-5 h-5 mr-2" />
                      Play Recording
                    </button>
                    <audio ref={audioRef} onEnded={() => setIsPlaying(false)} className="hidden" />
                  </div>
                )}

                {/* Analysis Button */}
                {currentRecording && !analysisComplete && (
                  <div className="text-center">
                    <button
                      onClick={analyzeRecording}
                      disabled={isAnalyzing}
                      className="btn-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isAnalyzing ? 'Analyzing...' : 'Analyze Recording'}
                    </button>
                  </div>
                )}

                {/* Results */}
                {analysisComplete && (
                  <div className="card bg-green-50 border-green-200">
                    <div className="text-center">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                      <h4 className="text-lg font-semibold text-green-800 mb-2">Analysis Complete!</h4>
                      <p className="text-green-700 text-sm">
                        Your speech patterns indicate healthy cognitive function. 
                        Continue with the full assessment for detailed insights.
                      </p>
                    </div>
                  </div>
                )}

                {/* Demo Button */}
                <div className="text-center pt-4 border-t border-gray-200">
                  <button
                    onClick={startDemo}
                    className="btn-secondary px-6 py-3"
                  >
                    Try Full Demo
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Demo Mode */
          <div className="max-w-4xl mx-auto">
            <div className="card">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-dark mb-2">
                  {assessmentTasks[currentTask].title}
                </h3>
                <p className="text-gray-600">{assessmentTasks[currentTask].description}</p>
              </div>

              <div className="space-y-6">
                {/* Task Content */}
                <div className="p-6 bg-soft/20 rounded-lg">
                  <h4 className="font-semibold text-dark mb-3">Instructions:</h4>
                  <p className="text-gray-700 mb-4">{assessmentTasks[currentTask].instruction}</p>
                  
                  {assessmentTasks[currentTask].text && (
                    <div className="p-4 bg-white rounded-lg border">
                      <h5 className="font-medium text-dark mb-2">Text to Read:</h5>
                      <p className="text-gray-700">"{assessmentTasks[currentTask].text}"</p>
                    </div>
                  )}
                </div>

                {/* Recording Controls */}
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <button
                      onClick={startRecording}
                      disabled={isRecording}
                      className="flex items-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
                  </div>

                  {isRecording && (
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary mb-2">
                        {formatTime(recordingTime)}
                      </div>
                      <div className="flex items-center justify-center text-danger">
                        <div className="w-3 h-3 bg-danger rounded-full mr-2 animate-pulse"></div>
                        Recording in progress...
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation */}
                <div className="flex justify-between pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setShowDemo(false)}
                    className="btn-secondary px-6 py-3"
                  >
                    Back to Overview
                  </button>
                  
                  <button
                    onClick={nextTask}
                    disabled={!currentRecording}
                    className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {currentTask === assessmentTasks.length - 1 ? 'Complete Demo' : 'Next Task'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="card bg-gradient-to-r from-primary/5 to-accent/5 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-dark mb-4">Ready for a Complete Assessment?</h3>
            <p className="text-gray-600 mb-6">
              Get a comprehensive analysis of your cognitive health with our full voice assessment suite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/register" 
                className="btn-primary px-8 py-3"
              >
                Start Full Assessment
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link 
                href="/tests/speech" 
                className="btn-secondary px-8 py-3"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
