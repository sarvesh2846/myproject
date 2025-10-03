'use client'

import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m BrainWarrior AI Assistant. I can help you with questions about dementia screening, cognitive health, and our platform. How can I assist you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 2000)
  }

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()
    
    if (input.includes('dementia') || input.includes('alzheimer')) {
      return 'Dementia is a general term for loss of memory, language, problem-solving and other thinking abilities. BrainWarrior AI helps detect early signs through cognitive screening tests. Would you like to learn more about our screening process?'
    }
    
    if (input.includes('test') || input.includes('screening')) {
      return 'Our cognitive screening includes three types of tests: 1) Speech analysis to detect language patterns, 2) Picture-based tests for visual processing, and 3) Cognitive assessments for memory and reasoning. Each test takes about 5-10 minutes.'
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
    
    // Default responses
    const defaultResponses = [
      'That\'s a great question! BrainWarrior AI specializes in early dementia detection through advanced cognitive screening. How can I help you learn more?',
      'I\'d be happy to help you understand more about cognitive health and our screening process. What specific information are you looking for?',
      'BrainWarrior AI is designed to make cognitive health assessment accessible and accurate. Is there a particular aspect you\'d like to explore?',
      'Our platform combines cutting-edge AI with clinical expertise to provide reliable cognitive assessments. What would you like to know more about?'
    ]
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const toggleChat = () => {
    setIsOpen(!isOpen)
    setIsMinimized(false)
  }

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 transition-all duration-300 flex items-center justify-center group z-50"
          aria-label="Open AI Chatbot"
        >
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-full animate-pulse"></div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 transition-all duration-300 ${
          isMinimized ? 'h-12' : 'h-96'
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-primary text-white rounded-t-lg">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5" />
              <span className="font-semibold">BrainWarrior AI</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleMinimize}
                className="p-1 hover:bg-white/20 rounded transition-colors"
                aria-label={isMinimized ? "Maximize" : "Minimize"}
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={toggleChat}
                className="p-1 hover:bg-white/20 rounded transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          {!isMinimized && (
            <>
              <div className="h-64 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.sender === 'bot' && (
                          <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        )}
                        {message.sender === 'user' && (
                          <User className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        )}
                        <div className="text-sm">{message.text}</div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Bot className="w-4 h-4" />
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything about cognitive health..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    disabled={isTyping}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isTyping}
                    className="px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
