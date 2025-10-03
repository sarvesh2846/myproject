'use client'

import React, { useState } from 'react'
import { 
  Brain, 
  Users, 
  FileText, 
  BarChart3, 
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  Globe,
  Zap,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react'
import Link from 'next/link'

export default function HowItWorksPage() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      id: 1,
      title: "Registration & Setup",
      description: "Create your account and choose your role (Patient, Guardian, Doctor, or Faculty)",
      icon: <Users className="w-8 h-8" />,
      details: [
        "Select your preferred language",
        "Complete basic demographic information",
        "Choose your role and permissions",
        "Review privacy and consent terms"
      ],
      duration: "2 minutes"
    },
    {
      id: 2,
      title: "Baseline Assessment",
      description: "Establish your cognitive baseline with initial health history and basic tests",
      icon: <FileText className="w-8 h-8" />,
      details: [
        "Medical history questionnaire",
        "Current medication list",
        "Basic cognitive screening",
        "Risk factor assessment"
      ],
      duration: "5 minutes"
    },
    {
      id: 3,
      title: "Cognitive Testing",
      description: "Complete comprehensive cognitive assessments across multiple domains",
      icon: <Brain className="w-8 h-8" />,
      details: [
        "Memory and attention tests",
        "Language and fluency assessments",
        "Executive function evaluations",
        "Visuospatial reasoning tasks"
      ],
      duration: "10-15 minutes"
    },
    {
      id: 4,
      title: "Speech Analysis",
      description: "AI-powered analysis of speech patterns and language complexity",
      icon: <Zap className="w-8 h-8" />,
      details: [
        "Voice recording and analysis",
        "Speech rate and fluency assessment",
        "Language complexity evaluation",
        "Prosody and articulation analysis"
      ],
      duration: "5-8 minutes"
    },
    {
      id: 5,
      title: "AI Processing",
      description: "BrainWarrior AI analyzes all data to generate comprehensive insights",
      icon: <BarChart3 className="w-8 h-8" />,
      details: [
        "Multi-modal data integration",
        "Machine learning analysis",
        "Risk score calculation",
        "Personalized recommendations"
      ],
      duration: "2-3 minutes"
    },
    {
      id: 6,
      title: "Results & Next Steps",
      description: "Receive detailed reports and actionable recommendations",
      icon: <CheckCircle className="w-8 h-8" />,
      details: [
        "Comprehensive risk assessment",
        "Domain-specific insights",
        "Personalized recommendations",
        "Healthcare provider referral if needed"
      ],
      duration: "Review time"
    }
  ]

  const features = [
    {
      icon: <Shield className="w-6 h-6 text-primary" />,
      title: "HIPAA Compliant",
      description: "Your data is protected with enterprise-grade security"
    },
    {
      icon: <Globe className="w-6 h-6 text-accent" />,
      title: "Multilingual Support",
      description: "Available in 18+ languages with real-time translation"
    },
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      title: "Quick & Convenient",
      description: "Complete assessment in 20-30 minutes from anywhere"
    },
    {
      icon: <Brain className="w-6 h-6 text-accent" />,
      title: "AI-Powered Accuracy",
      description: "95% accuracy rate validated by clinical studies"
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="gradient-bg brain-pattern py-20" style={{
        background: 'linear-gradient(135deg, #0B6E80 0%, #2EA8E5 100%)',
        position: 'relative'
      }}>
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in text-white">
              How BrainWarrior AI Works
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/95 max-w-3xl mx-auto animate-slide-up font-medium" style={{animationDelay: '0.2s'}}>
              A simple, step-by-step process that takes you from registration to comprehensive 
              cognitive health insights in just 20-30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              The BrainWarrior AI Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow these six simple steps to get your comprehensive cognitive health assessment
            </p>
          </div>

          {/* Step Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3">
                  {step.icon}
                </div>
                <span className="font-medium">{step.title}</span>
              </button>
            ))}
          </div>

          {/* Active Step Content */}
          <div className="card animate-fade-in">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-dark">
                      Step {steps[activeStep].id}: {steps[activeStep].title}
                    </h3>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{steps[activeStep].duration}</span>
                    </div>
                  </div>
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  {steps[activeStep].description}
                </p>
                <ul className="space-y-3">
                  {steps[activeStep].details.map((detail, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      {steps[activeStep].icon}
                    </div>
                    <h4 className="text-xl font-semibold text-dark mb-4">
                      {steps[activeStep].title}
                    </h4>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Progress: {activeStep + 1} of {steps.length} steps
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowRight className="w-5 h-5 mr-2 rotate-180" />
              Previous
            </button>
            <button
              onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
              disabled={activeStep === steps.length - 1}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Why Choose BrainWarrior AI?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced technology meets compassionate care in our comprehensive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-dark mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
                See It In Action
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Watch a quick demonstration of how BrainWarrior AI works, from 
                registration to receiving your comprehensive cognitive health report.
              </p>
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-soft/20 rounded-lg">
                  <Play className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <h4 className="font-semibold text-dark">Interactive Demo</h4>
                    <p className="text-sm text-gray-600">Try the platform with sample data</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-soft/20 rounded-lg">
                  <FileText className="w-6 h-6 text-accent mr-4" />
                  <div>
                    <h4 className="font-semibold text-dark">Sample Report</h4>
                    <p className="text-sm text-gray-600">See what your results will look like</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-soft/20 rounded-lg">
                  <Users className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <h4 className="font-semibold text-dark">User Stories</h4>
                    <p className="text-sm text-gray-600">Read testimonials from real users</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8">
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-gray-600">Demo Video Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join thousands of users who have already discovered their cognitive health status 
            with BrainWarrior AI. It's quick, accurate, and completely confidential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-soft transition-all duration-300 flex items-center justify-center group"
            >
              Start Your Assessment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/tests/cognitive"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center"
            >
              Try Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
