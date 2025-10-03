'use client'

import React from 'react'
import { 
  Mic, 
  Image, 
  Brain, 
  BarChart3, 
  Shield, 
  Globe, 
  Users, 
  Clock,
  FileText,
  Heart,
  ArrowRight
} from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: <Mic className="w-8 h-8 text-primary" />,
      title: "Speech Analysis",
      description: "Advanced voice pattern recognition to detect subtle changes in speech patterns, tone, and fluency that may indicate cognitive decline.",
      details: ["Voice quality analysis", "Speech rate monitoring", "Language complexity assessment", "Prosody analysis"]
    },
    {
      icon: <Image className="w-8 h-8 text-accent" />,
      title: "Picture Recognition",
      description: "Visual cognitive tests including clock drawing, object naming, and spatial reasoning assessments.",
      details: ["Clock drawing test", "Object recognition", "Spatial awareness", "Visual memory tasks"]
    },
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Cognitive Testing",
      description: "Comprehensive cognitive assessments covering memory, attention, executive function, and processing speed.",
      details: ["Memory tests", "Attention tasks", "Executive function", "Processing speed"]
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-accent" />,
      title: "AI Risk Scoring",
      description: "Machine learning algorithms analyze all data points to generate accurate risk scores with clinical explanations.",
      details: ["Risk stratification", "Trend analysis", "Clinical insights", "Progress tracking"]
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Privacy & Security",
      description: "HIPAA-compliant data handling with end-to-end encryption and secure cloud storage.",
      details: ["HIPAA compliance", "Data encryption", "Secure storage", "Access controls"]
    },
    {
      icon: <Globe className="w-8 h-8 text-accent" />,
      title: "Multilingual Support",
      description: "Support for 15+ languages including vernacular languages for global accessibility.",
      details: ["15+ languages", "Vernacular support", "Cultural adaptation", "Local dialects"]
    }
  ]

  const additionalFeatures = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Guardian Access",
      description: "Family members can monitor progress and receive alerts"
    },
    {
      icon: <Clock className="w-6 h-6 text-accent" />,
      title: "Quick Screening",
      description: "Complete assessment in just 5-10 minutes"
    },
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "Detailed Reports",
      description: "Comprehensive reports for healthcare providers"
    },
    {
      icon: <Heart className="w-6 h-6 text-accent" />,
      title: "Wellness Tips",
      description: "Personalized recommendations for brain health"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
            Comprehensive AI-Powered Screening
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our advanced AI system combines multiple assessment modalities to provide 
            the most accurate early-stage dementia detection available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="card hover:shadow-xl transition-all duration-500 hover:-translate-y-3 group animate-fade-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-dark ml-4 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-center text-sm text-gray-600 hover:text-primary transition-colors">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-150 transition-transform"></div>
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center text-primary text-sm font-medium group-hover:translate-x-2 transition-transform">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-dark mb-8 text-center">
            Additional Capabilities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="text-center p-4 rounded-lg hover:bg-soft/30 transition-colors">
                <div className="flex justify-center mb-3">
                  {feature.icon}
                </div>
                <h4 className="font-semibold text-dark mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
