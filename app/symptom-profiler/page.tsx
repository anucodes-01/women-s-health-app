"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import { SymptomSlider } from "@/components/symptom-slider"

interface SymptomCategory {
  title: string
  icon: string
  items: SymptomItem[]
}

interface SymptomItem {
  id: string
  label: string
  type: "slider" | "toggle" | "select"
  options?: string[]
  placeholder?: string
}

export default function SymptomProfiler() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [currentCategory, setCurrentCategory] = useState(0)
  const [symptoms, setSymptoms] = useState<Record<string, number | boolean | string>>({})

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) router.push("/login")

    const user = JSON.parse(userData || "{}")
    if (user.symptoms) {
      setSymptoms(user.symptoms)
    }
  }, [router])

  const categories: Record<"en" | "hi", SymptomCategory[]> = {
    en: [
      {
        title: "Menstrual Health",
        icon: "menstrual",
        items: [
          { id: "cycle_length", label: "Cycle Length (days)", type: "slider" },
          { id: "flow_intensity", label: "Flow Intensity (1-10)", type: "slider" },
          { id: "regularity", label: "Cycle Regularity", type: "toggle" },
          { id: "clotting", label: "Experience Blood Clots", type: "toggle" },
          { id: "cramps", label: "Cramp Severity (1-10)", type: "slider" }, // New item added
        ],
      },
      {
        title: "Pain Mapping",
        icon: "pain",
        items: [
          { id: "pelvic_pain", label: "Pelvic Pain Severity (1-10)", type: "slider" },
          { id: "lower_back_pain", label: "Lower Back Pain (1-10)", type: "slider" },
          { id: "leg_pain", label: "Leg Pain (1-10)", type: "slider" },
          { id: "pain_intercourse", label: "Pain During Intercourse", type: "toggle" },
        ],
      },
      {
        title: "Hormonal Indicators",
        icon: "hormonal",
        items: [
          { id: "acne", label: "Acne Severity (1-10)", type: "slider" },
          { id: "fatigue", label: "Fatigue Level (1-10)", type: "slider" },
          { id: "hair_thinning", label: "Hair Thinning", type: "toggle" },
          { id: "excess_hair", label: "Excess Hair Growth", type: "toggle" },
          { id: "weight_fluctuation", label: "Weight Fluctuations", type: "toggle" },
        ],
      },
      {
        title: "Mood & Mental Health",
        icon: "mental",
        items: [
          { id: "anxiety", label: "Anxiety Level (1-10)", type: "slider" },
          { id: "irritability", label: "Irritability (1-10)", type: "slider" },
          { id: "mood_swings", label: "Mood Swings", type: "toggle" },
          { id: "brain_fog", label: "Brain Fog", type: "toggle" },
        ],
      },
      {
        title: "Lifestyle Factors",
        icon: "lifestyle",
        items: [
          { id: "stress_level", label: "Stress Level (1-10)", type: "slider" },
          { id: "sleep_quality", label: "Sleep Quality (1-10)", type: "slider" },
          { id: "exercise_frequency", label: "Exercise Frequency (days/week)", type: "slider" },
        ],
      },
    ],
    hi: [
      {
        title: "मासिक स्वास्थ्य",
        icon: "menstrual",
        items: [
          { id: "cycle_length", label: "चक्र की लंबाई (दिन)", type: "slider" },
          { id: "flow_intensity", label: "प्रवाह की तीव्रता (1-10)", type: "slider" },
          { id: "regularity", label: "चक्र की नियमितता", type: "toggle" },
          { id: "clotting", label: "रक्त के थक्के का अनुभव", type: "toggle" },
          { id: "cramps", label: "मुस्कान की गंभीरता (1-10)", type: "slider" }, // New item added
        ],
      },
      {
        title: "दर्द मानचित्र",
        icon: "pain",
        items: [
          { id: "pelvic_pain", label: "श्रोणि दर्द की गंभीरता (1-10)", type: "slider" },
          { id: "lower_back_pain", label: "निचली पीठ का दर्द (1-10)", type: "slider" },
          { id: "leg_pain", label: "पैर का दर्द (1-10)", type: "slider" },
          { id: "pain_intercourse", label: "संभोग के दौरान दर्द", type: "toggle" },
        ],
      },
      {
        title: "हार्मोनल संकेतक",
        icon: "hormonal",
        items: [
          { id: "acne", label: "मुंहासों की गंभीरता (1-10)", type: "slider" },
          { id: "fatigue", label: "थकान का स्तर (1-10)", type: "slider" },
          { id: "hair_thinning", label: "बालों का झड़ना", type: "toggle" },
          { id: "excess_hair", label: "अत्यधिक बालों का विकास", type: "toggle" },
          { id: "weight_fluctuation", label: "वजन में उतार-चढ़ाव", type: "toggle" },
        ],
      },
      {
        title: "मानसिकता और मानसिक स्वास्थ्य",
        icon: "mental",
        items: [
          { id: "anxiety", label: "चिंता का स्तर (1-10)", type: "slider" },
          { id: "irritability", label: "चिड़चिड़ापन (1-10)", type: "slider" },
          { id: "mood_swings", label: "मानसिकता में उतार-चढ़ाव", type: "toggle" },
          { id: "brain_fog", label: "मानसिक भ्रम", type: "toggle" },
        ],
      },
      {
        title: "जीवनशैली कारक",
        icon: "lifestyle",
        items: [
          { id: "stress_level", label: "तनाव का स्तर (1-10)", type: "slider" },
          { id: "sleep_quality", label: "नींद की गुणवत्ता (1-10)", type: "slider" },
          { id: "exercise_frequency", label: "व्यायाम की आवृत्ति (दिन/सप्ताह)", type: "slider" },
        ],
      },
    ],
  }

  const t = categories[language]
  const category = t[currentCategory]

  const handleChange = (id: string, value: any) => {
    setSymptoms({ ...symptoms, [id]: value })
  }

  const saveSymptomsToUser = () => {
    const user = JSON.parse(localStorage.getItem("user") || "{}")
    user.symptoms = symptoms
    user.lastSymptomLog = new Date().toISOString()
    localStorage.setItem("user", JSON.stringify(user))
  }

  const calculatePriority = () => {
    const values = Object.values(symptoms)
    const highSeverity = values.filter((v) => typeof v === "number" && v >= 7).length
    const mediumSeverity = values.filter((v) => typeof v === "number" && v >= 4 && v < 7).length

    if (highSeverity >= 3) {
      return {
        level: "High",
        message:
          "Your symptoms indicate that seeking medical attention may be important. Please consult a healthcare provider.",
        variant: "destructive",
      }
    }
    if (highSeverity >= 1 || mediumSeverity >= 4) {
      return {
        level: "Moderate",
        message: "Consider scheduling a consultation with a healthcare provider to discuss your symptoms.",
        variant: "warning",
      }
    }
    return {
      level: "Low",
      message: "Continue tracking your symptoms to identify patterns over time. You're doing great.",
      variant: "info",
    }
  }

  const priority = calculatePriority()

  const handleComplete = () => {
    saveSymptomsToUser()
    router.push("/tracking")
  }

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        <section className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {language === "en" ? "Symptom Profiler" : "लक्षण प्रोफाइलर"}
          </h1>
          <p className="text-muted-foreground">
            {language === "en"
              ? "Gently log your symptoms to track your health journey. This is informational only—never a diagnosis."
              : "अपने लक्षणों को कोमलता से लॉग करें। यह केवल जानकारीपूर्ण है—कोई निदान नहीं।"}
          </p>
        </section>

        {/* Medical Disclaimer */}
        <div className="bg-accent/10 border border-accent/30 p-4 rounded-2xl mb-8 text-sm text-muted-foreground">
          <strong className="block mb-1">{language === "en" ? "Important Disclaimer" : "महत्वपूर्ण अस्वीकरण"}</strong>
          {language === "en"
            ? "This tool is for tracking, not diagnosis. Your responses will never replace professional medical advice. Always consult your healthcare provider."
            : "यह उपकरण केवल ट्रैकिंग के लिए है, निदान के लिए नहीं। आपकी प्रतिक्रियाएं कभी भी पेशेवर चिकित्सा सलाह की जगह नहीं लेंगी। हमेशा अपने स्वास्थ्य सेवा प्रदाता से परामर्श लें।"}
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Category Navigation */}
          <div className="lg:col-span-1">
            <div className="card-soft h-fit sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">{language === "en" ? "Categories" : "श्रेणियां"}</h3>
              <div className="space-y-2">
                {t.map((cat, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentCategory(i)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ease-out font-medium ${
                      currentCategory === i
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-secondary/10"
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="lg:col-span-3">
            <div className="card-soft">
              <h2 className="text-2xl font-bold text-foreground mb-8">
               {category.title}
              </h2>

              <div className="space-y-8 mb-8">
                {category.items.map((item) => (
                  <div key={item.id}>
                    {item.type === "slider" && (
                      <SymptomSlider
                        label={item.label}
                        value={(symptoms[item.id] as number) || 0}
                        onChange={(value) => handleChange(item.id, value)}
                      />
                    )}

                    {item.type === "toggle" && (
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-foreground">{item.label}</label>
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleChange(item.id, true)}
                            className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-300 ease-out ${
                              symptoms[item.id] === true
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:bg-secondary/10"
                            }`}
                          >
                            {language === "en" ? "Yes" : "हाँ"}
                          </button>
                          <button
                            onClick={() => handleChange(item.id, false)}
                            className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-300 ease-out ${
                              symptoms[item.id] === false
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:bg-secondary/10"
                            }`}
                          >
                            {language === "en" ? "No" : "नहीं"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-8 border-t border-border">
                <button
                  onClick={() => setCurrentCategory(Math.max(0, currentCategory - 1))}
                  disabled={currentCategory === 0}
                  className="px-6 py-3 rounded-full border border-border text-foreground hover:bg-muted disabled:opacity-50 transition-all duration-300 ease-out font-medium"
                >
                  {language === "en" ? "← Previous" : "← पिछला"}
                </button>

                {currentCategory < t.length - 1 ? (
                  <button
                    onClick={() => setCurrentCategory(currentCategory + 1)}
                    className="px-6 py-3 rounded-full btn-primary"
                  >
                    {language === "en" ? "Next →" : "अगला →"}
                  </button>
                ) : (
                  <button onClick={handleComplete} className="px-6 py-3 rounded-full btn-primary">
                    {language === "en" ? "Complete & View Insights" : "पूर्ण करें और अंतर्दृष्टि देखें"}
                  </button>
                )}
              </div>
            </div>

            {/* Priority Card */}
            {Object.values(symptoms).length > 0 && (
              <div
                className={`mt-6 p-6 rounded-2xl border-2 ${
                  priority.variant === "destructive"
                    ? "border-destructive bg-destructive/5"
                    : priority.variant === "warning"
                      ? "border-orange-400 bg-orange-400/5"
                      : "border-primary bg-primary/5"
                }`}
              >
                <h3 className="font-semibold text-foreground mb-2">
                  {language === "en" ? "Medical Attention Priority" : "चिकित्सा ध्यान प्राथमिकता"}: {priority.level}
                </h3>
                <p className="text-muted-foreground">{priority.message}</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
