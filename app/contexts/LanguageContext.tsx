'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

interface LanguageContextType {
  currentLanguage: string
  setLanguage: (language: string) => void
  translateText: (text: string) => string
  isTranslating: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const supportedLanguages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' }
]

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [isTranslating, setIsTranslating] = useState(false)
  const [googleTranslateLoaded, setGoogleTranslateLoaded] = useState(false)

  useEffect(() => {
    // Load Google Translate API
    const script = document.createElement('script')
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    script.async = true
    document.head.appendChild(script)

    // Initialize Google Translate
    window.googleTranslateElementInit = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: supportedLanguages.map(lang => lang.code).join(','),
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
          multilanguagePage: true
        }, 'google_translate_element')
        setGoogleTranslateLoaded(true)
      }
    }

    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferred-language')
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage)
    }

    return () => {
      // Cleanup
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  const setLanguage = (languageCode: string) => {
    setCurrentLanguage(languageCode)
    localStorage.setItem('preferred-language', languageCode)
    
    if (googleTranslateLoaded && window.google && window.google.translate) {
      setIsTranslating(true)
      
      // Method 1: Use Google Translate select element
      const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement
      if (selectElement) {
        selectElement.value = languageCode
        selectElement.dispatchEvent(new Event('change'))
      }
      
      // Method 2: Direct translation API call
      try {
        if (window.google && window.google.translate && window.google.translate.TranslateElement) {
          // Get the translate element instance
          const translateElement = document.querySelector('#google_translate_element')
          if (translateElement) {
            // Force translation by changing the page language
            const body = document.body
            if (body) {
              body.setAttribute('data-lang', languageCode)
            }
            
            // Try to access the Google Translate iframe
            const iframe = document.querySelector('.goog-te-banner-frame') as HTMLIFrameElement
            if (iframe && iframe.contentWindow) {
              iframe.contentWindow.postMessage({
                type: 'translate',
                language: languageCode
              }, '*')
            }
          }
        }
      } catch (error) {
        console.log('Direct translation method failed, using select element method')
      }
      
      // Method 3: Reload page with language parameter
      setTimeout(() => {
        if (languageCode !== 'en') {
          // Add language parameter to URL
          const url = new URL(window.location.href)
          url.searchParams.set('hl', languageCode)
          window.history.replaceState({}, '', url.toString())
        }
        setIsTranslating(false)
      }, 1000)
    } else {
      // Fallback: Show a message that translation is loading
      console.log('Google Translate not loaded yet, language preference saved')
    }
  }

  const translateText = (text: string): string => {
    // This is a placeholder - in a real implementation, you might want to use
    // a translation service or maintain a translation dictionary
    return text
  }

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      setLanguage,
      translateText,
      isTranslating
    }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export { supportedLanguages }
