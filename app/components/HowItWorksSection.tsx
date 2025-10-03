'use client'

import React from 'react'
import { 
  User, 
  FileText, 
  Brain, 
  BarChart3, 
  ArrowRight,
  CheckCircle,
  Clock,
  Shield
} from 'lucide-react'

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: <User className="w-8 h-8 text-white" />,
      title: "Registration & Consent",
      description: "Create your account, choose your role (Patient, Guardian, Doctor, Faculty), and provide informed consent for data collection.",
      details: ["Role selection", "Privacy consent", "Demographics", "Language preference"]
    },
    {
      number: "02",
      icon: <FileText className="w-8 h-8 text-white" />,
      title: "Baseline Assessment",
      description: "Complete initial health history, medication list, and baseline cognitive measurements to establish your starting point.",
      details: ["Medical history", "Medication list", "Baseline tests", "Risk factors"]
    },
    {
      number: "03",
      icon: <Brain className="w-8 h-8 text-white" />,
      title: "Cognitive Testing",
      description: "Engage in various cognitive assessments including memory tasks, attention tests, and problem-solving exercises.",
      details: ["Memory tests", "Attention tasks", "Executive function", "Processing speed"]
    },
    {
      number: "04",
      icon: <BarChart3 className="w-8 h-8 text-white" />,
      title: "AI Analysis & Results",
      description: "Our AI algorithms analyze all collected data to generate comprehensive risk scores and personalized recommendations.",
      details: ["Risk scoring", "Trend analysis", "Clinical insights", "Next steps"]
    }
  ]

  const testTypes = [
    {
      title: "Speech Analysis",
      duration: "2-3 minutes",
      description: "Voice recording and speech pattern analysis",
      icon: "🎤"
    },
    {
      title: "Picture Tests",
      duration: "3-4 minutes", 
      description: "Visual recognition and drawing tasks",
      icon: "🖼️"
    },
    {
      title: "Memory Tasks",
      duration: "2-3 minutes",
      description: "Short-term and working memory assessments",
      icon: "🧠"
    },
    {
      title: "Behavior Log",
      duration: "1-2 minutes",
      description: "Daily routine and behavior questionnaires",
      icon: "📝"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our streamlined process makes early dementia detection accessible, 
            accurate, and clinically validated.
          </p>
        </div>

        {/* Main Process Steps */}
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto shadow-lg">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                    <span className="text-sm font-bold text-primary">{step.number}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-dark mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {step.description}
                </p>
                
                <ul className="space-y-2 text-sm text-gray-500">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-primary mr-2" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Test Types Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-dark mb-4">
              Assessment Components
            </h3>
            <p className="text-lg text-gray-600">
              Each screening session includes multiple assessment types for comprehensive evaluation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testTypes.map((test, index) => (
              <div 
                key={index}
                className="card text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{test.icon}</div>
                <h4 className="text-lg font-semibold text-dark mb-2">
                  {test.title}
                </h4>
                <div className="flex items-center justify-center mb-3">
                  <Clock className="w-4 h-4 text-accent mr-2" />
                  <span className="text-sm text-gray-600">{test.duration}</span>
                </div>
                <p className="text-sm text-gray-600">
                  {test.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div className="mt-20 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-dark mb-2">
                Clinically Validated
              </h4>
              <p className="text-gray-600">
                Developed with leading neurologists and validated through clinical trials
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <h4 className="text-xl font-semibold text-dark mb-2">
                Quick & Convenient
              </h4>
              <p className="text-gray-600">
                Complete screening in 5-10 minutes from the comfort of your home
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-dark mb-2">
                Detailed Insights
              </h4>
              <p className="text-gray-600">
                Comprehensive reports with actionable recommendations for healthcare providers
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
