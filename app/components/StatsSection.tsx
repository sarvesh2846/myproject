'use client'

import React from 'react'
import { Users, Brain, Shield, Globe } from 'lucide-react'

export default function StatsSection() {
  const stats = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      number: "50M+",
      label: "People at Risk",
      description: "Worldwide dementia cases expected by 2030"
    },
    {
      icon: <Brain className="w-8 h-8 text-accent" />,
      number: "95%",
      label: "Accuracy Rate",
      description: "Clinical validation with medical professionals"
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      number: "100%",
      label: "Privacy Protected",
      description: "HIPAA compliant data handling"
    },
    {
      icon: <Globe className="w-8 h-8 text-accent" />,
      number: "15+",
      label: "Languages",
      description: "Multilingual support for global access"
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            Trusted by Healthcare Professionals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI-powered screening tool is validated by leading neurologists 
            and used by healthcare providers worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-soft/30 to-white border border-soft/50 hover:shadow-lg transition-all duration-500 hover:-translate-y-2 hover:scale-105 group animate-fade-in"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-dark mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors">
                {stat.description}
              </div>
              <div className="mt-4 h-1 bg-gradient-to-r from-primary to-accent rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
