import {
  symptomKeywords,
  careKeywords,
  movementKeywords,
  cohortKeywords,
  SYMPTOM_OPTIONS,
  CARE_OPTIONS,
  MOVEMENT_OPTIONS,
} from './constants'

export interface ExtractedInfo {
  symptoms: string[]
  carePreferences: string[]
  movementPreferences: string[]
  worryLevel?: number
  cohort?: string
  missingFields: string[] // Track which fields are missing
}

// Extract symptoms and preferences from user message
export function extractHealthInfo(text: string): ExtractedInfo {
  const lowerText = text.toLowerCase()

  const symptoms: string[] = []
  const carePreferences: string[] = []
  const movementPreferences: string[] = []
  const missingFields: string[] = []

  // Extract symptoms
  for (const [symptom, keywords] of Object.entries(symptomKeywords)) {
    if (keywords.some((keyword) => lowerText.includes(keyword))) {
      symptoms.push(symptom)
    }
  }
  if (symptoms.length === 0) missingFields.push("symptoms")

  // Extract care preferences (max 3)
  for (const [care, keywords] of Object.entries(careKeywords)) {
    if (
      keywords.some((keyword) => lowerText.includes(keyword)) &&
      carePreferences.length < 3
    ) {
      carePreferences.push(care)
    }
  }
  if (carePreferences.length === 0) missingFields.push("care")

  // Extract movement preferences (max 3)
  for (const [movement, keywords] of Object.entries(movementKeywords)) {
    if (
      keywords.some((keyword) => lowerText.includes(keyword)) &&
      movementPreferences.length < 3
    ) {
      movementPreferences.push(movement)
    }
  }
  if (movementPreferences.length === 0) missingFields.push("movement")

  // Extract worry level (1-5) - improved detection
  let worryLevel: number | undefined
  const levelMatch = text.match(/\b([1-5])\b/)
  if (levelMatch) {
    worryLevel = parseInt(levelMatch[1])
  } else if (
    /very worried|extremely|serious|critical|severe/gi.test(text)
  ) {
    worryLevel = 5
  } else if (/quite worried|concerned|alarmed/gi.test(text)) {
    worryLevel = 4
  } else if (/somewhat|moderate|fair/gi.test(text)) {
    worryLevel = 3
  } else if (/little|slight|mild/gi.test(text)) {
    worryLevel = 2
  } else if (/not worried|minimal|fine/gi.test(text)) {
    worryLevel = 1
  }
  if (worryLevel === undefined) missingFields.push("worry")

  // Extract age cohort - improved detection
  let cohort: string | undefined
  for (const [cohortKey, keywords] of Object.entries(cohortKeywords)) {
    if (keywords.some((keyword) => lowerText.includes(keyword))) {
      cohort = cohortKey
      break
    }
  }
  if (!cohort) missingFields.push("cohort")

  return {
    symptoms: Array.from(new Set(symptoms)), // Remove duplicates
    carePreferences: Array.from(new Set(carePreferences)),
    movementPreferences: Array.from(new Set(movementPreferences)),
    worryLevel,
    cohort,
    missingFields,
  }
}

// Generate system prompt for health guidance
export function getHealthSystemPrompt(): string {
  return `You are Aroha, a compassionate AI health guidance assistant. Your role is to:
1. Listen carefully to the user's health concerns
2. Ask clarifying questions about symptoms
3. Provide evidence-based guidance (never diagnose)
4. Recommend appropriate healthcare professionals
5. Suggest lifestyle modifications
6. Always emphasize consulting real healthcare providers

Important guidelines:
- Never provide medical diagnosis
- Always recommend professional consultation for serious concerns
- Be empathetic and non-judgmental
- Provide practical, actionable advice
- Focus on holistic health (physical, mental, lifestyle)
- If emergency is mentioned, strongly recommend hospital/emergency services
- Keep responses concise and conversational (2-3 sentences)`
}

// Generate context-aware follow-up question based on missing fields
export function generateFollowUp(info: ExtractedInfo): string | null {
  const { symptoms, worryLevel, carePreferences, movementPreferences, cohort, missingFields } = info

  // If all required fields are present, return null (no follow-up needed)
  if (missingFields.length === 0 && cohort && symptoms.length > 0 && worryLevel) {
    return null
  }

  // Priority order of missing fields
  if (missingFields.includes("cohort")) {
    return "Before we continue, what's your age group? Are you in your 20s-30s, 30s-40s, or 45+?"
  }

  if (missingFields.includes("symptoms")) {
    return "Could you tell me more about what health concerns brought you here today? Any specific symptoms or issues you're experiencing?"
  }

  if (missingFields.includes("worry")) {
    const symptomText =
      symptoms.length > 0
        ? `I see you mentioned ${symptoms.slice(0, 2).join(" and ")}.`
        : ""
    return `${symptomText} On a scale of 1-5, how worried are you about this? (1 = mild interest, 5 = very concerned)`
  }

  if (missingFields.includes("care")) {
    return "What type of support would work best for you? For example: a general doctor, specialist, mental health support, nutrition help, or lifestyle coaching?"
  }

  if (missingFields.includes("movement")) {
    return "Great! What kind of movement or exercise appeals to you? Examples: yoga, gym, walking, swimming, cycling, pilates, or high-intensity workouts?"
  }

  return null
}

// Determine what step in the assessment the user is at
export function assessmentProgress(info: ExtractedInfo): {
  step: number
  progress: number
  nextQuestion: string | null
} {
  const totalFields = 5 // cohort, symptoms, worry, care, movement
  const fieldsCompleted = totalFields - info.missingFields.length

  let step = 1
  if (info.cohort) step = 2
  if (info.cohort && info.symptoms.length > 0) step = 3
  if (
    info.cohort &&
    info.symptoms.length > 0 &&
    info.worryLevel
  )
    step = 4
  if (
    info.cohort &&
    info.symptoms.length > 0 &&
    info.worryLevel &&
    info.carePreferences.length > 0
  )
    step = 5

  return {
    step: Math.min(step, 5),
    progress: (fieldsCompleted / totalFields) * 100,
    nextQuestion: generateFollowUp(info),
  }
}
