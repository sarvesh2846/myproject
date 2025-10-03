'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Brain, Play, Shield, Users, Sparkles, Zap } from 'lucide-react'
import LanguageToggle from './LanguageToggle'

export default function HeroSection() {
  return (
    <section className="gradient-bg brain-pattern min-h-screen flex items-center relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0B6E80 0%, #2EA8E5 100%)',
      position: 'relative'
    }}>
      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        {/* Language Toggle - Top Right */}
        <div className="absolute top-8 right-8 z-20">
          <LanguageToggle />
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white animate-fade-in">
            <div className="flex items-center mb-4">
              <Sparkles className="w-6 h-6 text-white mr-2 animate-pulse" />
              <span className="text-white/95 font-medium text-lg">AI-Powered Healthcare Innovation</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight animate-slide-up">
              Detect Early-Stage 
              <span className="block text-white bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Dementia with BrainWarrior AI
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-white/95 leading-relaxed animate-slide-up font-medium" style={{animationDelay: '0.2s'}}>
              Advanced cognitive screening tool that analyzes speech, behavior, and cognitive patterns 
              to identify early dementia signs. Accessible, multilingual, and clinically validated.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-up" style={{animationDelay: '0.4s'}}>
              <Link 
                href="/register" 
                className="bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-soft hover:scale-105 transition-all duration-300 flex items-center justify-center group shadow-lg hover:shadow-xl"
              >
                <Zap className="mr-2 w-5 h-5 group-hover:animate-pulse" />
                Start Screening
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/login?role=doctor" 
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-primary hover:scale-105 transition-all duration-300 flex items-center justify-center group backdrop-blur-sm"
              >
                For Clinicians
                <Shield className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-white/95 animate-slide-up" style={{animationDelay: '0.6s'}}>
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
                <Shield className="w-5 h-5 mr-2 text-white" />
                <span className="font-medium">HIPAA Compliant</span>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
                <Users className="w-5 h-5 mr-2 text-white" />
                <span className="font-medium">Multi-language Support</span>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
                <Brain className="w-5 h-5 mr-2 text-white" />
                <span className="font-medium">AI-Powered</span>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{animationDelay: '0.3s'}}>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-500 shadow-2xl">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-slow">
                  <Brain className="w-12 h-12 text-white animate-bounce" style={{animationDuration: '3s'}} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 animate-slide-up">
                  BrainWarrior AI Analysis
                </h3>
                <p className="text-white/95 mb-6 animate-slide-up font-medium" style={{animationDelay: '0.1s'}}>
                  Our advanced algorithms analyze multiple cognitive domains to provide 
                  accurate risk assessment and early intervention recommendations.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center animate-slide-up" style={{animationDelay: '0.2s'}}>
                  <div className="bg-white/20 rounded-lg p-4 hover:bg-white/30 transition-all duration-300 hover:scale-105 border border-white/30">
                    <div className="text-2xl font-bold text-white">95%</div>
                    <div className="text-sm text-white/90 font-medium">Accuracy</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 hover:bg-white/30 transition-all duration-300 hover:scale-105 border border-white/30">
                    <div className="text-2xl font-bold text-white">5min</div>
                    <div className="text-sm text-white/90 font-medium">Test Time</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent/10 rounded-full animate-pulse-slow hover:bg-accent/20 transition-colors cursor-pointer"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-soft/10 rounded-full animate-pulse-slow hover:bg-soft/20 transition-colors cursor-pointer" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-1/2 -left-8 w-8 h-8 bg-primary/10 rounded-full animate-pulse-slow" style={{animationDelay: '3s'}}></div>
            <div className="absolute top-1/4 -right-8 w-6 h-6 bg-soft/10 rounded-full animate-pulse-slow" style={{animationDelay: '2.5s'}}></div>
          </div>
        </div>
      </div>
    </section>
  )
}
