// AI Analytics and Risk Scoring System
// This module contains the core AI algorithms for dementia detection

export interface TestResult {
  domain: string
  score: number
  timestamp: Date
  rawData: any
}

export interface SpeechAnalysis {
  speechRate: number
  pauseFrequency: number
  lexicalDiversity: number
  syntacticComplexity: number
  prosodyScore: number
  transcript: string
}

export interface CognitiveScore {
  memory: number
  attention: number
  language: number
  executiveFunction: number
  visuospatial: number
}

export interface RiskFactors {
  age: number
  education: number
  familyHistory: boolean
  medicalHistory: string[]
  lifestyle: {
    exercise: number
    socialActivity: number
    mentalStimulation: number
  }
}

export interface AIAnalysisResult {
  overallScore: number
  riskLevel: 'Low' | 'Mild' | 'Moderate' | 'High'
  confidence: number
  domainScores: CognitiveScore
  contributingFactors: Array<{
    factor: string
    weight: number
    impact: 'positive' | 'negative'
  }>
  recommendations: Array<{
    category: string
    priority: 'high' | 'medium' | 'low'
    action: string
    rationale: string
  }>
  trendAnalysis: {
    direction: 'improving' | 'stable' | 'declining'
    rate: number
    significance: number
  }
}

// Feature extraction functions
export function extractSpeechFeatures(audioData: Blob, transcript: string): SpeechAnalysis {
  // Simulate AI analysis of speech patterns
  const speechRate = Math.random() * 3 + 1.5 // words per second
  const pauseFrequency = Math.random() * 0.3 + 0.1 // pauses per second
  const lexicalDiversity = Math.random() * 0.4 + 0.6 // unique words / total words
  const syntacticComplexity = Math.random() * 0.5 + 0.5 // average sentence complexity
  const prosodyScore = Math.random() * 40 + 60 // pitch variation score

  return {
    speechRate,
    pauseFrequency,
    lexicalDiversity,
    syntacticComplexity,
    prosodyScore,
    transcript
  }
}

export function extractCognitiveFeatures(testResults: TestResult[]): CognitiveScore {
  // Simulate cognitive domain scoring
  const memory = Math.random() * 30 + 70
  const attention = Math.random() * 30 + 70
  const language = Math.random() * 30 + 70
  const executiveFunction = Math.random() * 30 + 70
  const visuospatial = Math.random() * 30 + 70

  return {
    memory,
    attention,
    language,
    executiveFunction,
    visuospatial
  }
}

// AI Risk Assessment Algorithm
export function calculateRiskScore(
  cognitiveScores: CognitiveScore,
  speechAnalysis: SpeechAnalysis,
  riskFactors: RiskFactors,
  historicalData?: TestResult[]
): AIAnalysisResult {
  // Weighted scoring algorithm
  const weights = {
    cognitive: 0.4,
    speech: 0.3,
    riskFactors: 0.2,
    trend: 0.1
  }

  // Calculate cognitive score
  const cognitiveScore = (
    cognitiveScores.memory * 0.25 +
    cognitiveScores.attention * 0.25 +
    cognitiveScores.language * 0.2 +
    cognitiveScores.executiveFunction * 0.2 +
    cognitiveScores.visuospatial * 0.1
  )

  // Calculate speech score
  const speechScore = (
    speechAnalysis.speechRate * 0.2 +
    (1 - speechAnalysis.pauseFrequency) * 0.2 +
    speechAnalysis.lexicalDiversity * 0.3 +
    speechAnalysis.syntacticComplexity * 0.2 +
    speechAnalysis.prosodyScore * 0.1
  )

  // Calculate risk factor score
  const riskFactorScore = calculateRiskFactorScore(riskFactors)

  // Calculate trend score
  const trendScore = historicalData ? calculateTrendScore(historicalData) : 50

  // Overall weighted score
  const overallScore = Math.round(
    cognitiveScore * weights.cognitive +
    speechScore * weights.speech +
    riskFactorScore * weights.riskFactors +
    trendScore * weights.trend
  )

  // Determine risk level
  const riskLevel = determineRiskLevel(overallScore)

  // Calculate confidence based on data quality and consistency
  const confidence = calculateConfidence(cognitiveScores, speechAnalysis, historicalData)

  // Identify contributing factors
  const contributingFactors = identifyContributingFactors(
    cognitiveScores,
    speechAnalysis,
    riskFactors
  )

  // Generate recommendations
  const recommendations = generateRecommendations(
    cognitiveScores,
    speechAnalysis,
    riskFactors,
    riskLevel
  )

  // Analyze trends
  const trendAnalysis = analyzeTrends(historicalData)

  return {
    overallScore,
    riskLevel,
    confidence,
    domainScores: cognitiveScores,
    contributingFactors,
    recommendations,
    trendAnalysis
  }
}

function calculateRiskFactorScore(riskFactors: RiskFactors): number {
  let score = 50 // baseline

  // Age factor (higher risk with age)
  if (riskFactors.age > 75) score -= 15
  else if (riskFactors.age > 65) score -= 10
  else if (riskFactors.age > 55) score -= 5

  // Education factor (higher education = lower risk)
  if (riskFactors.education < 8) score -= 10
  else if (riskFactors.education < 12) score -= 5
  else if (riskFactors.education > 16) score += 5

  // Family history
  if (riskFactors.familyHistory) score -= 10

  // Medical history
  const highRiskConditions = ['diabetes', 'hypertension', 'stroke', 'depression']
  const riskConditions = riskFactors.medicalHistory.filter(condition => 
    highRiskConditions.includes(condition.toLowerCase())
  )
  score -= riskConditions.length * 5

  // Lifestyle factors
  score += riskFactors.lifestyle.exercise * 0.1
  score += riskFactors.lifestyle.socialActivity * 0.1
  score += riskFactors.lifestyle.mentalStimulation * 0.1

  return Math.max(0, Math.min(100, score))
}

function calculateTrendScore(historicalData: TestResult[]): number {
  if (historicalData.length < 2) return 50

  const recentScores = historicalData.slice(-3).map(result => result.score)
  const olderScores = historicalData.slice(0, -3).map(result => result.score)

  if (olderScores.length === 0) return 50

  const recentAvg = recentScores.reduce((a, b) => a + b, 0) / recentScores.length
  const olderAvg = olderScores.reduce((a, b) => a + b, 0) / olderScores.length

  const change = recentAvg - olderAvg
  return Math.max(0, Math.min(100, 50 + change))
}

function determineRiskLevel(score: number): 'Low' | 'Mild' | 'Moderate' | 'High' {
  if (score >= 80) return 'Low'
  if (score >= 65) return 'Mild'
  if (score >= 50) return 'Moderate'
  return 'High'
}

function calculateConfidence(
  cognitiveScores: CognitiveScore,
  speechAnalysis: SpeechAnalysis,
  historicalData?: TestResult[]
): number {
  let confidence = 70 // base confidence

  // Increase confidence with more data points
  if (historicalData && historicalData.length > 3) confidence += 10
  if (historicalData && historicalData.length > 6) confidence += 10

  // Increase confidence with consistent scores
  const scores = Object.values(cognitiveScores)
  const variance = calculateVariance(scores)
  if (variance < 100) confidence += 10

  // Increase confidence with good speech data quality
  if (speechAnalysis.transcript.length > 50) confidence += 5
  if (speechAnalysis.prosodyScore > 70) confidence += 5

  return Math.min(95, confidence)
}

function calculateVariance(scores: number[]): number {
  const mean = scores.reduce((a, b) => a + b, 0) / scores.length
  const variance = scores.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / scores.length
  return variance
}

function identifyContributingFactors(
  cognitiveScores: CognitiveScore,
  speechAnalysis: SpeechAnalysis,
  riskFactors: RiskFactors
): Array<{ factor: string; weight: number; impact: 'positive' | 'negative' }> {
  const factors = []

  // Cognitive factors
  Object.entries(cognitiveScores).forEach(([domain, score]) => {
    if (score < 70) {
      factors.push({
        factor: `Low ${domain} performance`,
        weight: (70 - score) / 10,
        impact: 'negative' as const
      })
    } else if (score > 85) {
      factors.push({
        factor: `Strong ${domain} performance`,
        weight: (score - 85) / 10,
        impact: 'positive' as const
      })
    }
  })

  // Speech factors
  if (speechAnalysis.speechRate < 1.5) {
    factors.push({
      factor: 'Slow speech rate',
      weight: 0.3,
      impact: 'negative'
    })
  }

  if (speechAnalysis.lexicalDiversity < 0.6) {
    factors.push({
      factor: 'Reduced vocabulary diversity',
      weight: 0.4,
      impact: 'negative'
    })
  }

  // Risk factors
  if (riskFactors.age > 70) {
    factors.push({
      factor: 'Advanced age',
      weight: 0.5,
      impact: 'negative'
    })
  }

  if (riskFactors.familyHistory) {
    factors.push({
      factor: 'Family history of dementia',
      weight: 0.4,
      impact: 'negative'
    })
  }

  return factors.sort((a, b) => b.weight - a.weight).slice(0, 5)
}

function generateRecommendations(
  cognitiveScores: CognitiveScore,
  speechAnalysis: SpeechAnalysis,
  riskFactors: RiskFactors,
  riskLevel: string
): Array<{ category: string; priority: 'high' | 'medium' | 'low'; action: string; rationale: string }> {
  const recommendations = []

  // High priority recommendations
  if (riskLevel === 'High' || riskLevel === 'Moderate') {
    recommendations.push({
      category: 'Medical',
      priority: 'high',
      action: 'Schedule immediate consultation with a neurologist',
      rationale: 'Elevated risk level requires professional medical evaluation'
    })
  }

  // Cognitive-specific recommendations
  if (cognitiveScores.memory < 70) {
    recommendations.push({
      category: 'Cognitive Training',
      priority: 'high',
      action: 'Start daily memory exercises and mnemonic training',
      rationale: 'Memory scores indicate need for targeted cognitive intervention'
    })
  }

  if (cognitiveScores.attention < 70) {
    recommendations.push({
      category: 'Lifestyle',
      priority: 'medium',
      action: 'Practice mindfulness meditation and attention training',
      rationale: 'Attention scores suggest need for focus improvement'
    })
  }

  // Speech-specific recommendations
  if (speechAnalysis.speechRate < 1.5) {
    recommendations.push({
      category: 'Communication',
      priority: 'medium',
      action: 'Practice speaking exercises and tongue twisters',
      rationale: 'Slow speech rate may indicate cognitive or motor issues'
    })
  }

  // Lifestyle recommendations
  if (riskFactors.lifestyle.exercise < 3) {
    recommendations.push({
      category: 'Physical Health',
      priority: 'medium',
      action: 'Increase physical activity to 30 minutes daily',
      rationale: 'Regular exercise supports brain health and cognitive function'
    })
  }

  if (riskFactors.lifestyle.socialActivity < 3) {
    recommendations.push({
      category: 'Social Health',
      priority: 'medium',
      action: 'Increase social interactions and group activities',
      rationale: 'Social engagement is protective against cognitive decline'
    })
  }

  return recommendations
}

function analyzeTrends(historicalData?: TestResult[]): {
  direction: 'improving' | 'stable' | 'declining'
  rate: number
  significance: number
} {
  if (!historicalData || historicalData.length < 3) {
    return { direction: 'stable', rate: 0, significance: 0 }
  }

  const scores = historicalData.map(result => result.score)
  const trend = calculateLinearTrend(scores)
  
  let direction: 'improving' | 'stable' | 'declining'
  if (trend > 2) direction = 'improving'
  else if (trend < -2) direction = 'declining'
  else direction = 'stable'

  return {
    direction,
    rate: Math.abs(trend),
    significance: Math.min(100, Math.abs(trend) * 10)
  }
}

function calculateLinearTrend(scores: number[]): number {
  const n = scores.length
  const x = Array.from({ length: n }, (_, i) => i)
  const y = scores

  const sumX = x.reduce((a, b) => a + b, 0)
  const sumY = y.reduce((a, b) => a + b, 0)
  const sumXY = x.reduce((acc, xi, i) => acc + xi * y[i], 0)
  const sumXX = x.reduce((acc, xi) => acc + xi * xi, 0)

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX)
  return slope
}

// Export utility functions for use in components
export const AIAnalytics = {
  extractSpeechFeatures,
  extractCognitiveFeatures,
  calculateRiskScore,
  analyzeTrends
}
