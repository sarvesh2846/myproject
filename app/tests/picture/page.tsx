'use client'

import React, { useState, useRef, useEffect } from 'react'
import { 
  Camera, 
  Upload, 
  RotateCcw, 
  CheckCircle, 
  X, 
  ArrowLeft, 
  ArrowRight,
  Image as ImageIcon,
  Eye,
  Brain,
  Target,
  Clock,
  AlertCircle
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function PictureTestPage() {
  const router = useRouter()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [currentTest, setCurrentTest] = useState(0)
  const [isDrawing, setIsDrawing] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [testResults, setTestResults] = useState<any[]>([])
  const [timeRemaining, setTimeRemaining] = useState(300) // 5 minutes
  const [isTestActive, setIsTestActive] = useState(false)

  const pictureTests = [
    {
      id: 1,
      title: "Clock Drawing Test",
      description: "Draw a clock showing 10 minutes past 11",
      instructions: "Draw a clock face with numbers and hands showing 10 minutes past 11. Take your time and be as accurate as possible.",
      type: "drawing",
      timeLimit: 300,
      image: "/images/clock-example.jpg"
    },
    {
      id: 2,
      title: "House Drawing Test",
      description: "Draw a simple house with basic features",
      instructions: "Draw a house with a roof, walls, door, and at least two windows. Include any other details you think are important.",
      type: "drawing",
      timeLimit: 240,
      image: "/images/house-example.jpg"
    },
    {
      id: 3,
      title: "Face Recognition Test",
      description: "Identify emotions in facial expressions",
      instructions: "Look at the following images and identify the emotion shown in each face. Select the most appropriate emotion from the options provided.",
      type: "recognition",
      timeLimit: 180,
      images: [
        { url: "/images/face1.jpg", emotion: "happy", options: ["happy", "sad", "angry", "surprised"] },
        { url: "/images/face2.jpg", emotion: "sad", options: ["happy", "sad", "angry", "surprised"] },
        { url: "/images/face3.jpg", emotion: "angry", options: ["happy", "sad", "angry", "surprised"] }
      ]
    },
    {
      id: 4,
      title: "Object Recognition Test",
      description: "Identify common objects in images",
      instructions: "Look at the following images and identify what object is shown. Select the correct answer from the multiple choice options.",
      type: "recognition",
      timeLimit: 120,
      images: [
        { url: "/images/object1.jpg", object: "apple", options: ["apple", "orange", "banana", "grape"] },
        { url: "/images/object2.jpg", object: "car", options: ["car", "truck", "bus", "motorcycle"] },
        { url: "/images/object3.jpg", object: "book", options: ["book", "magazine", "newspaper", "notebook"] }
      ]
    }
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTestActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleTestComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTestActive, timeRemaining])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const startTest = () => {
    setIsTestActive(true)
    setTimeRemaining(pictureTests[currentTest].timeLimit)
    toast.success('Picture test started! Take your time and do your best.')
  }

  const handleTestComplete = () => {
    setIsTestActive(false)
    const result = {
      testId: pictureTests[currentTest].id,
      testName: pictureTests[currentTest].title,
      completed: true,
      timeSpent: pictureTests[currentTest].timeLimit - timeRemaining,
      timestamp: new Date().toISOString()
    }
    setTestResults(prev => [...prev, result])
    toast.success('Test completed! Great job.')
  }

  const handleDrawingStart = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    ctx.beginPath()
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
  }

  const handleDrawingMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
    ctx.stroke()
  }

  const handleDrawingEnd = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const nextTest = () => {
    if (currentTest < pictureTests.length - 1) {
      setCurrentTest(prev => prev + 1)
      setUploadedImage(null)
      clearCanvas()
    } else {
      router.push('/tests/results')
    }
  }

  const prevTest = () => {
    if (currentTest > 0) {
      setCurrentTest(prev => prev - 1)
      setUploadedImage(null)
      clearCanvas()
    }
  }

  const currentTestData = pictureTests[currentTest]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => router.back()}
                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-dark">Picture Tests</h1>
                <p className="text-gray-600">Visual and spatial cognitive assessments</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-1" />
                {formatTime(timeRemaining)}
              </div>
              <div className="text-sm text-gray-600">
                Test {currentTest + 1} of {pictureTests.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Test Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Progress</span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(((currentTest + 1) / pictureTests.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentTest + 1) / pictureTests.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Current Test */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Test Instructions */}
          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="p-2 bg-primary/10 rounded-lg mr-3">
                  <ImageIcon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-dark">{currentTestData.title}</h2>
                  <p className="text-gray-600">{currentTestData.description}</p>
                </div>
              </div>
              
              <div className="bg-soft/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-dark mb-2">Instructions:</h3>
                <p className="text-gray-700">{currentTestData.instructions}</p>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  Time Limit: {formatTime(currentTestData.timeLimit)}
                </div>
                <div className="flex items-center">
                  <Target className="w-4 h-4 mr-1" />
                  {currentTestData.type === 'drawing' ? 'Drawing Test' : 'Recognition Test'}
                </div>
              </div>

              {!isTestActive && (
                <button
                  onClick={startTest}
                  className="w-full btn-primary py-3 text-lg font-semibold"
                >
                  Start Test
                </button>
              )}
            </div>

            {/* Test Results Summary */}
            {testResults.length > 0 && (
              <div className="card">
                <h3 className="font-semibold text-dark mb-4">Completed Tests</h3>
                <div className="space-y-2">
                  {testResults.map((result, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                      <div className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                        <span className="text-sm font-medium text-dark">{result.testName}</span>
                      </div>
                      <span className="text-xs text-gray-600">
                        {formatTime(result.timeSpent)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Test Interface */}
          <div className="space-y-6">
            {currentTestData.type === 'drawing' ? (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-dark">Drawing Canvas</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={clearCanvas}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 mr-1 inline" />
                      Clear
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Upload className="w-4 h-4 mr-1 inline" />
                      Upload
                    </button>
                  </div>
                </div>

                {uploadedImage ? (
                  <div className="relative">
                    <img 
                      src={uploadedImage} 
                      alt="Uploaded drawing" 
                      className="w-full h-96 object-contain border border-gray-300 rounded-lg bg-white"
                    />
                    <button
                      onClick={() => setUploadedImage(null)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="relative">
                    <canvas
                      ref={canvasRef}
                      width={600}
                      height={400}
                      className="w-full h-96 border-2 border-gray-300 rounded-lg cursor-crosshair bg-white"
                      onMouseDown={handleDrawingStart}
                      onMouseMove={handleDrawingMove}
                      onMouseUp={handleDrawingEnd}
                      onMouseLeave={handleDrawingEnd}
                    />
                    <div className="absolute top-2 left-2 text-sm text-gray-500 bg-white/80 px-2 py-1 rounded">
                      Click and drag to draw
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="card">
                <h3 className="font-semibold text-dark mb-4">Recognition Test</h3>
                <div className="space-y-4">
                  {currentTestData.images?.map((image, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-gray-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 mb-2">What do you see in this image?</p>
                          <div className="grid grid-cols-2 gap-2">
                            {image.options.map((option, optionIndex) => (
                              <button
                                key={optionIndex}
                                className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Test Controls */}
            <div className="flex items-center justify-between">
              <button
                onClick={prevTest}
                disabled={currentTest === 0}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </button>

              <div className="flex space-x-2">
                {isTestActive && (
                  <button
                    onClick={handleTestComplete}
                    className="btn-primary flex items-center"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete Test
                  </button>
                )}
              </div>

              <button
                onClick={nextTest}
                className="btn-primary flex items-center"
              >
                {currentTest === pictureTests.length - 1 ? 'View Results' : 'Next'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="mt-8 card bg-blue-50 border-blue-200">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Important Notes</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Take your time and do your best on each test</li>
                <li>• There are no right or wrong answers - we're assessing your cognitive patterns</li>
                <li>• If you need to take a break, you can pause and resume later</li>
                <li>• Your results will be analyzed by our AI system for insights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
