// Shared assessment options used across manual and AI modes

export const COHORT_OPTIONS = [
  { age: "23–35", life: "Early career & independence" },
  { age: "36–45", life: "Family & career peak" },
  { age: "45–60+", life: "Active health maintenance" },
]

export const SYMPTOM_OPTIONS = [
  "Hair fall",
  "Eyesight changes",
  "Back pain",
  "Fatigue",
  "Poor sleep",
  "Stress",
  "Gut health",
  "Mood swings",
  "Thyroid",
  "Blood pressure",
]

export const CARE_OPTIONS = [
  "General physician",
  "Medical specialist",
  "Mental health",
  "Ayurveda / traditional",
  "Nutrition support",
  "Physiotherapy",
  "Lifestyle coaching",
  "Help me decide",
]

export const MOVEMENT_OPTIONS = [
  "Yoga",
  "Gym",
  "Walking",
  "Swimming",
  "Cycling",
  "Pilates",
  "High intensity",
  "Not sure yet",
]

// Keyword mappings for NLP extraction
export const symptomKeywords: Record<string, string[]> = {
  "Hair fall": ["hair fall", "hair loss", "baldness", "hair thinning"],
  "Eyesight changes": [
    "eyesight",
    "vision",
    "eye strain",
    "blurred vision",
    "vision problems",
  ],
  "Back pain": ["back pain", "back ache", "lower back", "upper back", "backache"],
  Fatigue: ["fatigue", "tired", "exhaustion", "low energy", "tiredness"],
  "Poor sleep": [
    "sleep",
    "insomnia",
    "cant sleep",
    "sleepless",
    "can't sleep",
    "sleep problem",
  ],
  Stress: ["stress", "anxiety", "anxious", "worried", "tension"],
  "Gut health": [
    "stomach",
    "digestion",
    "gut",
    "constipation",
    "diarrhea",
    "digestive",
  ],
  "Mood swings": ["mood", "moody", "irritable", "depression", "depressed"],
  Thyroid: ["thyroid", "hormones", "hormonal"],
  "Blood pressure": ["blood pressure", "bp", "hypertension", "high blood pressure"],
}

export const careKeywords: Record<string, string[]> = {
  "General physician": ["general", "doctor", "physician", "gp"],
  "Medical specialist": ["specialist", "expert", "specialist doctor"],
  "Mental health": ["mental", "psychologist", "counselor", "psychiatrist", "therapy"],
  "Ayurveda / traditional": [
    "ayurveda",
    "ayurvedic",
    "traditional",
    "herbal",
    "natural",
  ],
  "Nutrition support": ["nutrition", "diet", "nutritionist", "dietitian"],
  Physiotherapy: ["physio", "physical", "therapy", "physiotherapy"],
  "Lifestyle coaching": ["lifestyle", "coach", "coaching", "wellness"],
  "Help me decide": ["help me", "not sure", "unsure", "advice"],
}

export const movementKeywords: Record<string, string[]> = {
  Yoga: ["yoga", "yogi"],
  Gym: ["gym", "weightlifting", "strength", "weight training"],
  Walking: ["walk", "walking", "stroll"],
  Swimming: ["swim", "swimming", "pool"],
  Cycling: ["cycle", "cycling", "bike", "biking"],
  Pilates: ["pilates"],
  "High intensity": ["hiit", "high intensity", "running", "run", "sprinting"],
  "Not sure yet": ["not sure", "unsure", "no idea", "not decided"],
}

export const cohortKeywords: Record<string, string[]> = {
  "23–35": ["23", "25", "30", "35", "early", "young", "twenties", "early 30s"],
  "36–45": ["36", "40", "45", "family", "career", "mid-career"],
  "45–60+": ["45", "50", "60", "active", "maintenance", "senior", "older"],
}
