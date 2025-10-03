'use client'

import React from 'react'
import { 
  Brain, 
  Users, 
  Award, 
  Shield, 
  Target,
  Heart,
  Globe,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Medical Officer",
      expertise: "Neurology & Cognitive Assessment",
      image: "/images/team1.jpg",
      description: "Leading neurologist with 15+ years of experience in dementia research and early detection."
    },
    {
      name: "Dr. Michael Chen",
      role: "AI Research Director",
      expertise: "Machine Learning & Healthcare AI",
      image: "/images/team2.jpg",
      description: "AI researcher specializing in healthcare applications and cognitive pattern recognition."
    },
    {
      name: "Dr. Maria Rodriguez",
      role: "Clinical Research Lead",
      expertise: "Geriatric Medicine & Clinical Trials",
      image: "/images/team3.jpg",
      description: "Geriatrician focused on improving quality of life for aging populations through technology."
    }
  ]

  const milestones = [
    {
      year: "2020",
      title: "Research Foundation",
      description: "Initial research into AI-powered cognitive assessment began"
    },
    {
      year: "2021",
      title: "Clinical Validation",
      description: "First clinical trials with 500+ participants"
    },
    {
      year: "2022",
      title: "AI Model Development",
      description: "BrainWarrior AI algorithms trained on clinical data"
    },
    {
      year: "2023",
      title: "Platform Launch",
      description: "Public launch with multilingual support"
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Serving users in 18+ languages worldwide"
    }
  ]

  const values = [
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: "Patient-Centered Care",
      description: "Every decision we make prioritizes the well-being and dignity of our users."
    },
    {
      icon: <Shield className="w-8 h-8 text-accent" />,
      title: "Privacy & Security",
      description: "HIPAA-compliant data protection with transparent privacy practices."
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Global Accessibility",
      description: "Making advanced healthcare accessible to people regardless of language or location."
    },
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "Clinical Excellence",
      description: "Rigorous validation and continuous improvement of our AI models."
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
              About BrainWarrior AI
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/95 max-w-3xl mx-auto animate-slide-up font-medium" style={{animationDelay: '0.2s'}}>
              Pioneering the future of early dementia detection through advanced AI technology 
              and compassionate healthcare innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                To revolutionize early dementia detection by making advanced AI-powered cognitive 
                screening accessible, accurate, and available in multiple languages worldwide.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We believe that early detection can significantly improve quality of life and 
                treatment outcomes for individuals and their families.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register" className="btn-primary flex items-center justify-center">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="/how-it-works" className="btn-secondary flex items-center justify-center">
                  Learn How It Works
                </Link>
              </div>
            </div>
            <div className="animate-slide-up" style={{animationDelay: '0.3s'}}>
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Target className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-dark">95%</div>
                    <div className="text-sm text-gray-600">Accuracy Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-accent" />
                    </div>
                    <div className="text-2xl font-bold text-dark">10K+</div>
                    <div className="text-sm text-gray-600">Users Served</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Globe className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-dark">18+</div>
                    <div className="text-sm text-gray-600">Languages</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-accent" />
                    </div>
                    <div className="text-2xl font-bold text-dark">50+</div>
                    <div className="text-sm text-gray-600">Clinical Partners</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at BrainWarrior AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leading experts in neurology, AI research, and healthcare technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-dark mb-2">
                  {member.name}
                </h3>
                <div className="text-accent font-medium mb-2">
                  {member.role}
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  {member.expertise}
                </div>
                <p className="text-gray-600 text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From research to global impact - our milestones in advancing dementia detection
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-accent"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} animate-fade-in`}
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card hover:shadow-lg transition-all duration-300">
                      <div className="text-2xl font-bold text-primary mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-dark mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center relative z-10">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Be part of the future of healthcare. Start your cognitive health journey with BrainWarrior AI today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-soft transition-all duration-300 flex items-center justify-center group"
            >
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
