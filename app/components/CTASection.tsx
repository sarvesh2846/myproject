'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Shield, Users, Stethoscope, BarChart3 } from 'lucide-react'

export default function CTASection() {
  const roles = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Patient",
      description: "Take cognitive screening tests and track your brain health over time",
      link: "/register?role=patient",
      color: "from-primary to-primary/80"
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Guardian", 
      description: "Monitor your loved one's cognitive health and receive important updates",
      link: "/register?role=guardian",
      color: "from-accent to-accent/80"
    },
    {
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      title: "Doctor",
      description: "Access patient screening results and clinical decision support tools",
      link: "/register?role=doctor",
      color: "from-primary to-primary/80"
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-accent" />,
      title: "Faculty",
      description: "Research access to anonymized data and advanced analytics",
      link: "/register?role=faculty",
      color: "from-accent to-accent/80"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get Started Today
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Join thousands of users who are already using our AI-powered 
            dementia detection tool to monitor and improve brain health.
          </p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {roles.map((role, index) => (
            <Link 
              key={index}
              href={role.link}
              className="group bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/20"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors">
                  {role.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {role.title}
                </h3>
                <p className="text-white/80 mb-4 leading-relaxed">
                  {role.description}
                </p>
                <div className="flex items-center justify-center text-white/90 group-hover:text-white transition-colors">
                  <span className="mr-2">Get Started</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Main CTA */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 text-center border border-white/20">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Brain Health Journey?
            </h3>
            <p className="text-xl text-white/90 mb-8">
              Take the first step towards early detection and prevention. 
              Our AI-powered screening is free, confidential, and takes just minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/register"
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-soft transition-all duration-300 flex items-center justify-center group"
              >
                Start Free Screening
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/about"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center space-x-8 text-white/80">
              <div className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                <span>100% Secure</span>
              </div>
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span>Trusted by 10K+ Users</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
