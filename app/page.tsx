'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  Brain, 
  Shield, 
  Users, 
  Stethoscope, 
  BarChart3, 
  CheckCircle,
  ArrowRight,
  Play,
  BookOpen,
  Heart,
  Sparkles,
  Zap,
  TrendingUp,
  Award,
  Clock,
  Globe
} from 'lucide-react'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import HowItWorksSection from './components/HowItWorksSection'
import StatsSection from './components/StatsSection'
import VoiceAssessmentSection from './components/VoiceAssessmentSection'
import CTASection from './components/CTASection'
import Chatbot from './components/Chatbot'
import VoiceAssistant from './components/VoiceAssistant'
import { useLanguage } from './contexts/LanguageContext'

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const { currentLanguage } = useLanguage()

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const quickStats = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      number: "10K+",
      label: "Active Users",
      description: "Trusted by users worldwide"
    },
    {
      icon: <Brain className="w-6 h-6 text-accent" />,
      number: "50K+",
      label: "Tests Completed",
      description: "Cognitive assessments performed"
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      number: "95%",
      label: "Accuracy Rate",
      description: "Clinically validated results"
    },
    {
      icon: <Globe className="w-6 h-6 text-accent" />,
      number: "18+",
      label: "Languages",
      description: "Global accessibility"
    }
  ]

  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Neurologist",
      content: "BrainWarrior AI has revolutionized our early detection capabilities. The accuracy and ease of use are remarkable.",
      rating: 5
    },
    {
      name: "Margaret Chen",
      role: "Patient",
      content: "The multilingual support made it so easy for my family to understand the results. Truly accessible healthcare.",
      rating: 5
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Geriatrician",
      content: "The AI-powered analysis provides insights we couldn't get before. It's a game-changer for dementia care.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Quick Stats Bar */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => (
              <div 
                key={index}
                className={`text-center p-4 rounded-lg bg-gradient-to-br from-soft/30 to-white border border-soft/50 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 animate-fade-in ${
                  isLoaded ? 'animate-slide-up' : ''
                }`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex justify-center mb-3">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                <div className="text-sm font-semibold text-dark mb-1">{stat.label}</div>
                <div className="text-xs text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <FeaturesSection />
      <VoiceAssessmentSection />
      <HowItWorksSection />
      
      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Trusted by Healthcare Professionals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See what doctors, patients, and caregivers say about BrainWarrior AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="card hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Sparkles key={i} className="w-4 h-4 text-warn fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-dark">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Powered by Advanced AI Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              BrainWarrior AI combines cutting-edge machine learning with clinical expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Brain className="w-8 h-8 text-primary" />,
                title: "Neural Networks",
                description: "Deep learning models trained on clinical data"
              },
              {
                icon: <TrendingUp className="w-8 h-8 text-accent" />,
                title: "Predictive Analytics",
                description: "Advanced algorithms for risk assessment"
              },
              {
                icon: <Shield className="w-8 h-8 text-primary" />,
                title: "Privacy First",
                description: "HIPAA-compliant data protection"
              },
              {
                icon: <Zap className="w-8 h-8 text-accent" />,
                title: "Real-time Processing",
                description: "Instant results and recommendations"
              }
            ].map((tech, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-soft/20 to-white border border-soft/50 hover:shadow-lg transition-all duration-500 hover:-translate-y-2 group animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  {tech.icon}
                </div>
                <h3 className="text-lg font-semibold text-dark mb-2">{tech.title}</h3>
                <p className="text-sm text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      
      {/* AI Chatbot */}
      <Chatbot />
      
      {/* Voice Assistant */}
      <VoiceAssistant />
    </div>
  )
}
