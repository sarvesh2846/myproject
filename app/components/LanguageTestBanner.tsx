'use client'

import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { Globe, X, CheckCircle, AlertCircle } from 'lucide-react'

export default function LanguageTestBanner() {
  const { currentLanguage, isTranslating } = useLanguage()
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-gradient-to-r from-primary to-accent text-white p-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Globe className="w-5 h-5" />
          <div>
            <h3 className="font-semibold">BrainWarrior AI - Multilingual Support</h3>
            <p className="text-sm opacity-90">
              Current language: {currentLanguage.toUpperCase()} 
              {isTranslating && (
                <span className="ml-2 inline-flex items-center">
                  <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin mr-1"></div>
                  Translating...
                </span>
              )}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-sm">
            <CheckCircle className="w-4 h-4" />
            <span>Google Translate Active</span>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

// Language Status Indicator
export function LanguageStatusIndicator() {
  const { currentLanguage, isTranslating } = useLanguage()

  return (
    <div className="fixed bottom-4 left-4 bg-white shadow-lg rounded-lg p-3 border border-gray-200 z-40">
      <div className="flex items-center space-x-2">
        <Globe className="w-4 h-4 text-primary" />
        <div className="text-sm">
          <div className="font-medium text-dark">
            {currentLanguage.toUpperCase()}
          </div>
          {isTranslating ? (
            <div className="flex items-center text-accent">
              <div className="w-2 h-2 border border-accent border-t-transparent rounded-full animate-spin mr-1"></div>
              <span className="text-xs">Translating</span>
            </div>
          ) : (
            <div className="flex items-center text-green-600">
              <CheckCircle className="w-3 h-3 mr-1" />
              <span className="text-xs">Ready</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
