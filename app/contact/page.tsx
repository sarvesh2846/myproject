'use client'

import React, { useState } from 'react'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  Users,
  HelpCircle,
  Shield,
  Brain
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Message sent successfully! We\'ll get back to you soon.')
      setFormData({ name: '', email: '', subject: '', message: '', category: 'general' })
    } catch (error) {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: "Email Support",
      details: "support@brainwarrior.ai",
      description: "Get help with your account and technical issues"
    },
    {
      icon: <Phone className="w-6 h-6 text-accent" />,
      title: "Phone Support",
      details: "+1 (555) 123-4567",
      description: "Speak with our support team directly"
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: "Office Address",
      details: "123 Healthcare Ave, Medical District, NY 10001",
      description: "Visit our headquarters for in-person support"
    },
    {
      icon: <Clock className="w-6 h-6 text-accent" />,
      title: "Business Hours",
      details: "Mon-Fri: 9AM-6PM EST",
      description: "We're here to help during business hours"
    }
  ]

  const faqItems = [
    {
      question: "How do I reset my password?",
      answer: "Click on 'Forgot Password' on the login page and follow the instructions sent to your email."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, we use enterprise-grade security and are HIPAA compliant. Your data is encrypted and never shared without consent."
    },
    {
      question: "How accurate are the test results?",
      answer: "Our AI has achieved 95% accuracy in clinical validation studies, making it one of the most reliable early dementia detection tools."
    },
    {
      question: "Can I use BrainWarrior AI in my language?",
      answer: "Yes, we support 18+ languages with real-time translation. You can switch languages at any time."
    },
    {
      question: "How long does an assessment take?",
      answer: "A complete assessment typically takes 20-30 minutes, including cognitive tests, speech analysis, and questionnaire completion."
    },
    {
      question: "What should I do with my results?",
      answer: "Results are for informational purposes. We recommend sharing them with your healthcare provider for professional interpretation."
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <section className="gradient-bg brain-pattern py-20" style={{
        background: 'linear-gradient(135deg, #0B6E80 0%, #2EA8E5 100%)',
        position: 'relative'
      }}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in text-white">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/95 max-w-3xl mx-auto animate-slide-up font-medium">
              Get in touch with our support team. We're here to help you with any questions or concerns.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="flex justify-center mb-4">
                  {info.icon}
                </div>
                <h3 className="text-lg font-semibold text-dark mb-2">
                  {info.title}
                </h3>
                <p className="text-primary font-medium mb-2">
                  {info.details}
                </p>
                <p className="text-sm text-gray-600">
                  {info.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Send us a Message
            </h2>
            <p className="text-xl text-gray-600">
              Have a question or need help? Fill out the form below and we'll get back to you.
            </p>
          </div>

          <div className="form-container">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="form-input"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-dark mb-2">
                  Category
                </label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="form-select"
                >
                  <option value="general">General Inquiry</option>
                  <option value="technical">Technical Support</option>
                  <option value="billing">Billing Question</option>
                  <option value="feature">Feature Request</option>
                  <option value="bug">Bug Report</option>
                </select>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-dark mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white text-dark placeholder-gray-500"
                  placeholder="Enter the subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="form-textarea"
                  placeholder="Enter your message"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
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
            {faqItems.map((faq, index) => (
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

      {/* Support Options */}
      <section className="py-20 bg-gradient-to-br from-soft/20 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Other Ways to Get Help
            </h2>
            <p className="text-xl text-gray-600">
              Explore additional support resources
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex justify-center mb-4">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-dark mb-3">
                Live Chat
              </h3>
              <p className="text-gray-600 mb-4">
                Chat with our support team in real-time for immediate assistance.
              </p>
              <button className="btn-primary">
                Start Chat
              </button>
            </div>

            <div className="card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex justify-center mb-4">
                <HelpCircle className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-dark mb-3">
                Help Center
              </h3>
              <p className="text-gray-600 mb-4">
                Browse our comprehensive knowledge base for detailed guides and tutorials.
              </p>
              <button className="btn-secondary">
                Visit Help Center
              </button>
            </div>

            <div className="card text-center hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex justify-center mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-dark mb-3">
                Community Forum
              </h3>
              <p className="text-gray-600 mb-4">
                Connect with other users and share experiences in our community forum.
              </p>
              <button className="btn-primary">
                Join Community
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
