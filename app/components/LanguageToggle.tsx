'use client'

import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { Globe, ChevronDown, Check } from 'lucide-react'
import { supportedLanguages } from '../contexts/LanguageContext'

export default function LanguageToggle() {
  const { currentLanguage, setLanguage, isTranslating } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const currentLang = supportedLanguages.find(lang => lang.code === currentLanguage)

  const handleLanguageChange = (languageCode: string) => {
    setLanguage(languageCode)
    setIsOpen(false)
    
    // Show feedback to user
    if (typeof window !== 'undefined') {
      const selectedLang = supportedLanguages.find(lang => lang.code === languageCode)
      const notification = document.createElement('div')
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #0B6E80;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 9999;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
      `
      notification.textContent = `Language changed to ${selectedLang?.name || languageCode}`
      document.body.appendChild(notification)
      
      setTimeout(() => {
        notification.remove()
      }, 3000)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isTranslating}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/40 text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 shadow-lg"
      >
        <Globe className="w-4 h-4" />
        <span className="text-sm font-medium">
          {currentLang?.flag} {currentLang?.name}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-80 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs text-gray-500 px-3 py-2 border-b border-gray-100">
              Select Language / भाषा चुनें
            </div>
            {supportedLanguages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full flex items-center justify-between px-3 py-2 text-left hover:bg-gray-50 rounded-md transition-colors ${
                  currentLanguage === language.code ? 'bg-primary/10 text-primary' : 'text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{language.flag}</span>
                  <span className="font-medium">{language.name}</span>
                </div>
                {currentLanguage === language.code && (
                  <Check className="w-4 h-4 text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Google Translate Element (Hidden) */}
      <div id="google_translate_element" className="hidden"></div>
    </div>
  )
}

// Compact version for mobile
export function LanguageToggleCompact() {
  const { currentLanguage, setLanguage, isTranslating } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const currentLang = supportedLanguages.find(lang => lang.code === currentLanguage)

  const handleLanguageChange = (languageCode: string) => {
    setLanguage(languageCode)
    setIsOpen(false)
    
    // Show feedback to user
    if (typeof window !== 'undefined') {
      const selectedLang = supportedLanguages.find(lang => lang.code === languageCode)
      const notification = document.createElement('div')
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #0B6E80;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 9999;
        font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
      `
      notification.textContent = `Language changed to ${selectedLang?.name || languageCode}`
      document.body.appendChild(notification)
      
      setTimeout(() => {
        notification.remove()
      }, 3000)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isTranslating}
        className="flex items-center space-x-1 px-2 py-1 rounded-md bg-white/20 backdrop-blur-sm border border-white/40 text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 shadow-lg"
      >
        <Globe className="w-3 h-3" />
        <span className="text-xs">{currentLang?.flag}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-60 overflow-y-auto">
          <div className="p-1">
            {supportedLanguages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full flex items-center space-x-2 px-2 py-1 text-left hover:bg-gray-50 rounded-md transition-colors text-sm ${
                  currentLanguage === language.code ? 'bg-primary/10 text-primary' : 'text-gray-700'
                }`}
              >
                <span>{language.flag}</span>
                <span className="truncate">{language.name}</span>
                {currentLanguage === language.code && (
                  <Check className="w-3 h-3 text-primary ml-auto" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
