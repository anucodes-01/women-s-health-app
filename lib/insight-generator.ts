export interface InsightData {
  symptoms: Record<string, number | boolean>
}

export function generateInsights(data: InsightData) {
  const insights = []
  const { symptoms } = data

  // Pain pattern insight
  const painSymptoms = ["pelvic_pain", "lower_back_pain", "leg_pain"]
  const painValues = painSymptoms.map((s) => symptoms[s]).filter((v) => typeof v === "number" && v > 0) as number[]
  if (painValues.some((v) => v >= 7)) {
    insights.push({
      title: "High Pain Severity",
      message: "Your pain levels are elevated. Consider reaching out to your healthcare provider.",
      icon: "🩹",
      variant: "warning",
    })
  }

  // Hormonal pattern insight
  if (symptoms.acne || symptoms.hair_thinning || symptoms.excess_hair) {
    insights.push({
      title: "Hormonal Changes Noted",
      message:
        "Your symptoms show patterns that may indicate hormonal fluctuations. This is worth discussing with your doctor.",
      icon: "⚖️",
      variant: "info",
    })
  }

  // Mood pattern insight
  const moodSymptoms = ["anxiety", "mood_swings", "irritability"]
  const moodValues = moodSymptoms.map((s) => symptoms[s]).filter((v) => typeof v === "number" || v === true) as (
    | number
    | boolean
  )[]
  if (moodValues.length >= 2) {
    insights.push({
      title: "Mood Patterns Detected",
      message:
        "Multiple mood-related symptoms are present. Tracking these alongside your cycle may reveal helpful patterns.",
      icon: "🧠",
      variant: "default",
    })
  }

  // Lifestyle impact
  const stressLevel = symptoms.stress_level as number
  const sleepQuality = symptoms.sleep_quality as number
  if ((stressLevel || 0) >= 7 && (sleepQuality || 0) <= 4) {
    insights.push({
      title: "Stress & Sleep Connection",
      message: "High stress and poor sleep often interact. Addressing sleep may help reduce overall symptom severity.",
      icon: "😴",
      variant: "default",
    })
  }

  return insights
}
