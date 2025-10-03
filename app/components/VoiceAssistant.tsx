'use client'

import React, { useState, useRef, useEffect } from 'react'
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  X, 
  Minimize2, 
  Maximize2,
  Bot,
  User,
  Send,
  Loader2,
  Settings,
  HelpCircle,
  AlertCircle
} from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'assistant'
  timestamp: Date
  isVoice?: boolean
}

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your BrainWarrior AI Voice Assistant. I can help you with questions about cognitive health, dementia screening, and our platform. You can speak to me or type your questions. How can I assist you today?',
      sender: 'assistant',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [recognition, setRecognition] = useState<any>(null)
  const [speechSynthesis, setSpeechSynthesis] = useState<SpeechSynthesis | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [voiceSpeed, setVoiceSpeed] = useState(1)
  const [voicePitch, setVoicePitch] = useState(1)
  const [micSupported, setMicSupported] = useState(false)
  const [micError, setMicError] = useState<string | null>(null)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Initialize Speech Recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition()
          recognition.continuous = false
          recognition.interimResults = false
          recognition.lang = 'en-US'
          recognition.maxAlternatives = 1

          recognition.onstart = () => {
            setIsListening(true)
            setMicError(null)
          }

          recognition.onresult = (event) => {
            if (event.results && event.results.length > 0) {
              const transcript = event.results[0][0].transcript
              setInputText(transcript)
              handleSendMessage(transcript)
            }
          }

          recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error)
            setIsListening(false)
            
            switch (event.error) {
              case 'no-speech':
                setMicError('No speech detected. Please try again.')
                break
              case 'audio-capture':
                setMicError('Microphone not found. Please check your microphone.')
                break
              case 'not-allowed':
                setMicError('Microphone permission denied. Please allow microphone access.')
                break
              case 'network':
                setMicError('Network error. Please check your internet connection.')
                break
              default:
                setMicError(`Speech recognition error: ${event.error}`)
            }
          }

          recognition.onend = () => {
            setIsListening(false)
          }

          setRecognition(recognition)
          setMicSupported(true)
        } catch (error) {
          console.error('Failed to initialize speech recognition:', error)
          setMicSupported(false)
          setMicError('Speech recognition not supported in this browser.')
        }
      } else {
        setMicSupported(false)
        setMicError('Speech recognition not supported in this browser.')
      }

      // Initialize Speech Synthesis
      if ('speechSynthesis' in window) {
        setSpeechSynthesis(window.speechSynthesis)
      }
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const speak = (text: string) => {
    if (!speechSynthesis || isMuted) return

    // Cancel any ongoing speech
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = voiceSpeed
    utterance.pitch = voicePitch
    utterance.volume = 0.8

    utterance.onstart = () => {
      setIsSpeaking(true)
    }

    utterance.onend = () => {
      setIsSpeaking(false)
    }

    utterance.onerror = () => {
      setIsSpeaking(false)
    }

    speechSynthesis.speak(utterance)
  }

  const startListening = async () => {
    if (!recognition) {
      setMicError('Speech recognition not available. Please refresh the page.')
      return
    }

    if (isListening) {
      return
    }

    try {
      // Request microphone permission first
      await navigator.mediaDevices.getUserMedia({ audio: true })
      recognition.start()
    } catch (error) {
      console.error('Microphone access error:', error)
      setMicError('Microphone access denied. Please allow microphone access in your browser settings.')
    }
  }

  const stopListening = () => {
    if (recognition && isListening) {
      recognition.stop()
    }
  }

  const generateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()
    
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return 'Hello! I\'m here to help you with questions about BrainWarrior AI and cognitive health. What would you like to know?'
    }
    
    if (input.includes('dementia') || input.includes('alzheimer')) {
      return 'Dementia is a general term for loss of memory, language, problem-solving and other thinking abilities. BrainWarrior AI helps detect early signs through cognitive screening tests. Would you like to learn more about our screening process?'
    }
    
    if (input.includes('test') || input.includes('screening') || input.includes('assessment')) {
      return 'Our cognitive screening includes three types of tests: speech analysis, picture-based tests, and cognitive assessments. Each test takes about 5-10 minutes and provides valuable insights into your cognitive health.'
    }
    
    if (input.includes('how') && input.includes('work')) {
      return 'BrainWarrior AI uses advanced machine learning to analyze your responses across multiple cognitive domains. Our AI compares your patterns with clinical data to provide accurate risk assessments. The process is simple, non-invasive, and can be done from home.'
    }
    
    if (input.includes('accuracy') || input.includes('reliable')) {
      return 'Our AI has achieved 95% accuracy in clinical validation studies. The system is continuously updated with new research data and has been tested with thousands of users across different demographics.'
    }
    
    if (input.includes('privacy') || input.includes('secure')) {
      return 'Your privacy is our priority. All data is encrypted and HIPAA compliant. We never share personal information without consent, and you can delete your data at any time. Our security measures meet the highest healthcare standards.'
    }
    
    if (input.includes('cost') || input.includes('price') || input.includes('free')) {
      return 'Basic cognitive screening is available for free. Premium features and detailed reports may have associated costs. We also offer institutional pricing for healthcare providers. Would you like to start with a free screening?'
    }
    
    if (input.includes('help') || input.includes('support')) {
      return 'I\'m here to help! You can contact our support team at support@brainwarrior.ai or call 1-800-BRAIN-AI. We also have a comprehensive FAQ section and user guides available on our website.'
    }
    
    if (input.includes('doctor') || input.includes('physician') || input.includes('clinician')) {
      return 'Healthcare professionals can access our clinical dashboard to view patient results, generate reports, and track cognitive health trends. We offer special pricing and training for medical institutions.'
    }
    
    if (input.includes('family') || input.includes('caregiver') || input.includes('loved one')) {
      return 'Family members and caregivers can use our Guardian dashboard to monitor their loved one\'s cognitive health, track changes over time, and share results with healthcare providers. It\'s designed to be user-friendly for all family members.'
    }
    
    if (input.includes('language') || input.includes('multilingual')) {
      return 'BrainWarrior AI supports 18+ languages including English, Spanish, French, German, Chinese, Japanese, and more. The interface automatically detects your language preference and provides culturally appropriate assessments.'
    }
    
    if (input.includes('voice') || input.includes('speak') || input.includes('talk')) {
      return 'I can understand and respond to voice commands! Just click the microphone button and speak your question. I can also read responses aloud to you. You can adjust my voice settings in the settings menu.'
    }
    
    if (input.includes('stop') || input.includes('mute') || input.includes('quiet')) {
      return 'I can stop speaking if you\'d like. You can also mute my voice responses in the settings. Is there anything else I can help you with?'
    }
    
    // Default responses
    const defaultResponses = [
      'That\'s a great question! BrainWarrior AI specializes in early dementia detection through advanced cognitive screening. How can I help you learn more?',
      'I\'d be happy to help you understand more about cognitive health and our screening process. What specific information are you looking for?',
      'BrainWarrior AI is designed to make cognitive health assessment accessible and accurate. Is there a particular aspect you\'d like to explore?',
      'Our platform combines cutting-edge AI with clinical expertise to provide reliable cognitive assessments. What would you like to know more about?',
      'I\'m here to assist you with any questions about BrainWarrior AI and cognitive health. Feel free to ask me anything!'
    ]
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputText.trim()
    if (!messageText) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
      isVoice: !!text
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsProcessing(true)

    // Simulate AI processing
    setTimeout(() => {
      const response = generateResponse(messageText)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'assistant',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsProcessing(false)
      
      // Speak the response
      speak(response)
    }, 1000 + Math.random() * 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const toggleAssistant = () => {
    setIsOpen(!isOpen)
    setIsMinimized(false)
  }

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  const stopSpeaking = () => {
    if (speechSynthesis) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  return (
    <>
      {/* Voice Assistant Button */}
      {!isOpen && (
        <button
          onClick={toggleAssistant}
          className="fixed bottom-20 right-6 w-14 h-14 bg-accent text-white rounded-full shadow-lg hover:bg-accent/90 transition-all duration-300 flex items-center justify-center group z-50"
          aria-label="Open Voice Assistant"
        >
          <Mic className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
        </button>
      )}

      {/* Voice Assistant Window */}
      {isOpen && (
        <div className={`fixed bottom-20 right-6 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 transition-all duration-300 ${
          isMinimized ? 'h-12' : 'h-96'
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-accent text-white rounded-t-lg">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5" />
              <span className="font-semibold">Voice Assistant</span>
              {isSpeaking && (
                <div className="flex space-x-1">
                  <div className="w-1 h-3 bg-white rounded animate-pulse"></div>
                  <div className="w-1 h-3 bg-white rounded animate-pulse" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-1 h-3 bg-white rounded animate-pulse" style={{animationDelay: '0.2s'}}></div>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-1 hover:bg-white/20 rounded transition-colors"
                aria-label="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={toggleMinimize}
                className="p-1 hover:bg-white/20 rounded transition-colors"
                aria-label={isMinimized ? "Maximize" : "Minimize"}
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={toggleAssistant}
                className="p-1 hover:bg-white/20 rounded transition-colors"
                aria-label="Close Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && !isMinimized && (
            <div className="p-4 bg-gray-50 border-b border-gray-200">
              <h4 className="font-semibold text-dark mb-3">Voice Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Voice Speed</span>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={voiceSpeed}
                    onChange={(e) => setVoiceSpeed(parseFloat(e.target.value))}
                    className="w-20"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Voice Pitch</span>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={voicePitch}
                    onChange={(e) => setVoicePitch(parseFloat(e.target.value))}
                    className="w-20"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Mute Voice</span>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`p-1 rounded ${isMuted ? 'bg-red-100 text-red-600' : 'bg-gray-200 text-gray-600'}`}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Messages */}
          {!isMinimized && (
            <>
              <div className="h-48 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-accent text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.sender === 'assistant' && (
                          <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        )}
                        {message.sender === 'user' && (
                          <User className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        )}
                        <div className="text-sm">{message.text}</div>
                      </div>
                      {message.isVoice && (
                        <div className="text-xs opacity-75 mt-1">🎤 Voice input</div>
                      )}
                    </div>
                  </div>
                ))}
                
                {isProcessing && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Bot className="w-4 h-4" />
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Controls */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-2 mb-3">
                  <button
                    onClick={isListening ? stopListening : startListening}
                    disabled={!micSupported}
                    className={`p-2 rounded-lg transition-colors ${
                      isListening 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : micSupported
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-gray-300 text-gray-500'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                    title={isListening ? 'Stop listening' : micSupported ? 'Start voice input' : 'Microphone not supported'}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                  
                  {isSpeaking && (
                    <button
                      onClick={stopSpeaking}
                      className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      title="Stop speaking"
                    >
                      <VolumeX className="w-4 h-4" />
                    </button>
                  )}
                  
                  <div className="flex-1 text-xs text-gray-500">
                    {isListening ? 'Listening...' : 
                     micSupported ? 'Click mic to speak' : 
                     'Microphone not supported'}
                  </div>
                </div>

                {/* Error Message */}
                {micError && (
                  <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span className="text-xs text-red-700">{micError}</span>
                    </div>
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your question..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
                    disabled={isProcessing}
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    disabled={!inputText.trim() || isProcessing}
                    className="px-3 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
