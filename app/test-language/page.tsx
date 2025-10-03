'use client'

import React from 'react'
import LanguageToggle from '../components/LanguageToggle'
import { useLanguage } from '../contexts/LanguageContext'

export default function TestLanguagePage() {
  const { currentLanguage, isTranslating } = useLanguage()

  return (
    <div className="min-h-screen bg-bg p-8">
      <div className="max-w-4xl mx-auto">
        <div className="card">
          <h1 className="text-3xl font-bold text-dark mb-6">
            Language Toggle Test - BrainWarrior AI
          </h1>
          
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-dark mb-4">Current Language: {currentLanguage}</h2>
            {isTranslating && (
              <div className="text-accent font-medium mb-4">
                🔄 Translating page...
              </div>
            )}
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-dark mb-4">Language Toggle Component:</h3>
            <LanguageToggle />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-dark">Sample Content to Test Translation:</h3>
            
            <div className="p-4 bg-soft/20 rounded-lg">
              <h4 className="font-semibold text-dark mb-2">Welcome to BrainWarrior AI</h4>
              <p className="text-gray-600">
                This is a comprehensive cognitive screening tool that uses advanced artificial intelligence 
                to detect early signs of dementia. Our BrainWarrior AI analyzes speech patterns, 
                cognitive performance, and behavioral data to provide accurate risk assessments.
              </p>
            </div>

            <div className="p-4 bg-primary/10 rounded-lg">
              <h4 className="font-semibold text-dark mb-2">Key Features</h4>
              <ul className="text-gray-600 space-y-1">
                <li>• Speech analysis and voice pattern recognition</li>
                <li>• Cognitive assessment tests</li>
                <li>• Memory and attention evaluations</li>
                <li>• Personalized health recommendations</li>
                <li>• Multilingual support with real-time translation</li>
              </ul>
            </div>

            <div className="p-4 bg-accent/10 rounded-lg">
              <h4 className="font-semibold text-dark mb-2">How It Works</h4>
              <p className="text-gray-600">
                Simply select your preferred language using the toggle above, and the entire webpage 
                will be translated instantly using Google Translate. This ensures accessibility 
                for users worldwide, regardless of their native language.
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
            <h4 className="font-semibold text-dark mb-2">Instructions:</h4>
            <ol className="text-gray-600 space-y-1 list-decimal list-inside">
              <li>Click on the language toggle button</li>
              <li>Select any language from the dropdown</li>
              <li>Watch as the entire page content translates</li>
              <li>Test different languages to see the translation in action</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
