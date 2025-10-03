'use client'

import React, { useState } from 'react'
import { 
  BookOpen, 
  FileText, 
  Video, 
  Download, 
  ExternalLink,
  Search,
  Filter,
  Heart,
  Brain,
  Users,
  Shield,
  Globe,
  Clock,
  Star,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Resources', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'research', name: 'Research Papers', icon: <FileText className="w-5 h-5" /> },
    { id: 'guides', name: 'User Guides', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'videos', name: 'Video Tutorials', icon: <Video className="w-5 h-5" /> },
    { id: 'tools', name: 'Assessment Tools', icon: <Brain className="w-5 h-5" /> },
    { id: 'support', name: 'Support Groups', icon: <Users className="w-5 h-5" /> }
  ]

  const resources = [
    {
      id: 1,
      title: "Understanding Early-Stage Dementia: A Comprehensive Guide",
      category: "guides",
      type: "PDF Guide",
      description: "Learn about the early signs of dementia, risk factors, and when to seek professional help.",
      downloadUrl: "#",
      readTime: "15 min read",
      rating: 4.8,
      downloads: 1250,
      icon: <FileText className="w-6 h-6 text-primary" />
    },
    {
      id: 2,
      title: "BrainWarrior AI User Manual",
      category: "guides",
      type: "User Guide",
      description: "Complete guide to using BrainWarrior AI platform, from registration to interpreting results.",
      downloadUrl: "#",
      readTime: "20 min read",
      rating: 4.9,
      downloads: 2100,
      icon: <BookOpen className="w-6 h-6 text-accent" />
    },
    {
      id: 3,
      title: "Cognitive Assessment Best Practices",
      category: "research",
      type: "Research Paper",
      description: "Clinical validation study of AI-powered cognitive assessment tools in early dementia detection.",
      downloadUrl: "#",
      readTime: "30 min read",
      rating: 4.7,
      downloads: 890,
      icon: <Brain className="w-6 h-6 text-primary" />
    },
    {
      id: 4,
      title: "How to Take Cognitive Tests - Video Tutorial",
      category: "videos",
      type: "Video",
      description: "Step-by-step video guide showing how to complete cognitive assessments effectively.",
      downloadUrl: "#",
      readTime: "12 min video",
      rating: 4.9,
      downloads: 3400,
      icon: <Video className="w-6 h-6 text-accent" />
    },
    {
      id: 5,
      title: "Multilingual Support Guide",
      category: "guides",
      type: "Language Guide",
      description: "Complete guide to using BrainWarrior AI in different languages and cultural contexts.",
      downloadUrl: "#",
      readTime: "10 min read",
      rating: 4.8,
      downloads: 1560,
      icon: <Globe className="w-6 h-6 text-primary" />
    },
    {
      id: 6,
      title: "Privacy and Data Protection",
      category: "guides",
      type: "Privacy Guide",
      description: "Learn how BrainWarrior AI protects your personal health information and maintains privacy.",
      downloadUrl: "#",
      readTime: "8 min read",
      rating: 4.9,
      downloads: 980,
      icon: <Shield className="w-6 h-6 text-accent" />
    },
    {
      id: 7,
      title: "Support Groups Directory",
      category: "support",
      type: "Directory",
      description: "Find local and online support groups for individuals and families affected by dementia.",
      downloadUrl: "#",
      readTime: "5 min read",
      rating: 4.6,
      downloads: 2100,
      icon: <Users className="w-6 h-6 text-primary" />
    },
    {
      id: 8,
      title: "Interpreting Your Results",
      category: "guides",
      type: "Results Guide",
      description: "Understanding your BrainWarrior AI assessment results and what they mean for your health.",
      downloadUrl: "#",
      readTime: "12 min read",
      rating: 4.8,
      downloads: 1800,
      icon: <FileText className="w-6 h-6 text-accent" />
    }
  ]

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const quickLinks = [
    {
      title: "Get Started",
      description: "New to BrainWarrior AI? Start here",
      icon: <ArrowRight className="w-6 h-6 text-primary" />,
      link: "/register",
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Take Assessment",
      description: "Begin your cognitive health journey",
      icon: <Brain className="w-6 h-6 text-accent" />,
      link: "/tests/cognitive",
      color: "bg-accent/10 text-accent"
    },
    {
      title: "View Results",
      description: "Check your assessment results",
      icon: <FileText className="w-6 h-6 text-primary" />,
      link: "/tests/results",
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Contact Support",
      description: "Get help when you need it",
      icon: <Users className="w-6 h-6 text-accent" />,
      link: "/contact",
      color: "bg-accent/10 text-accent"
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
              Resources & Support
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/95 max-w-3xl mx-auto animate-slide-up font-medium" style={{animationDelay: '0.2s'}}>
              Everything you need to understand, use, and benefit from BrainWarrior AI's 
              cognitive health platform.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => (
              <Link 
                key={index}
                href={link.link}
                className={`p-6 rounded-xl ${link.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex items-center mb-4">
                  {link.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{link.title}</h3>
                <p className="text-sm opacity-80">{link.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category.icon}
                  <span className="ml-2">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12 bg-gradient-to-br from-soft/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-dark mb-2">
              {selectedCategory === 'all' ? 'All Resources' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600">
              {filteredResources.length} resource{filteredResources.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource, index) => (
              <div 
                key={resource.id}
                className="card hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    {resource.icon}
                    <span className="ml-2 text-sm font-medium text-gray-600">
                      {resource.type}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {resource.readTime}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-dark mb-3 line-clamp-2">
                  {resource.title}
                </h3>

                <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                  {resource.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${
                            i < Math.floor(resource.rating) 
                              ? 'text-warn fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {resource.rating}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Download className="w-4 h-4 mr-1" />
                    {resource.downloads.toLocaleString()}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link 
                    href={resource.downloadUrl}
                    className="flex-1 btn-primary text-center flex items-center justify-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No resources found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search terms or category filter
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions about BrainWarrior AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "How accurate is BrainWarrior AI?",
                answer: "Our AI has achieved 95% accuracy in clinical validation studies, making it one of the most reliable early dementia detection tools available."
              },
              {
                question: "Is my data secure and private?",
                answer: "Yes, we use enterprise-grade security and are HIPAA compliant. Your data is encrypted and never shared without your explicit consent."
              },
              {
                question: "How long does an assessment take?",
                answer: "A complete assessment typically takes 20-30 minutes, including cognitive tests, speech analysis, and questionnaire completion."
              },
              {
                question: "Can I use BrainWarrior AI in my language?",
                answer: "Yes, we support 18+ languages with real-time translation. You can switch languages at any time during your assessment."
              },
              {
                question: "What should I do with my results?",
                answer: "Results are for informational purposes. We recommend sharing them with your healthcare provider for professional interpretation and next steps."
              },
              {
                question: "Is BrainWarrior AI free to use?",
                answer: "We offer both free basic assessments and premium detailed reports. Check our pricing page for more information."
              }
            ].map((faq, index) => (
              <div 
                key={index}
                className="card animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <h3 className="text-lg font-semibold text-dark mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need More Help?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Can't find what you're looking for? Our support team is here to help you 
            make the most of BrainWarrior AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-soft transition-all duration-300 flex items-center justify-center group"
            >
              Contact Support
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/register"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
