"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { AppHeader } from "@/components/app-header"

interface UserData {
  name: string
  symptoms?: Record<string, any>
  lastSymptomLog?: string
}

export default function TrackingPage() {
  const router = useRouter()
  const [user, setUser] = useState<UserData | null>(null)
  const [language, setLanguage] = useState<"en" | "hi">("en")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const content = {
    en: {
      title: "Tracking & Analytics",
      subtitle: "Monitor your health journey with visual insights and doctor-friendly reports",
      noData: "No tracking data yet",
      startTracking: "Start Symptom Tracking",
      message: "Once you log symptoms, you'll see visual trends here to help understand your patterns.",
      sampleCharts: "Sample Data Visualization",
      painTrends: "Pain Intensity Trends",
      moodTrends: "Mood & Energy Over Time",
      export: "Export Report",
      disclaimer:
        "These graphs show your tracked data as observations only. They do not diagnose any condition. Always consult a healthcare provider.",
    },
    hi: {
      title: "ट्रैकिंग और विश्लेषण",
      subtitle: "दृश्य अंतर्दृष्टि और डॉक्टर-अनुकूल रिपोर्ट के साथ अपनी स्वास्थ्य यात्रा की निगरानी करें",
      noData: "अभी कोई ट्रैकिंग डेटा नहीं है",
      startTracking: "लक्षण ट्रैकिंग शुरू करें",
      message: "एक बार जब आप लक्षणों को लॉग करते हैं, तो आप अपने पैटर्न को समझने में मदद के लिए यहां दृश्य प्रवृत्तियां देखेंगे।",
      sampleCharts: "नमूना डेटा दृश्यकरण",
      painTrends: "दर्द की तीव्रता प्रवृत्तियां",
      moodTrends: "मानसिकता और ऊर्जा समय के साथ",
      export: "रिपोर्ट निर्यात करें",
      disclaimer: "ये ग्राफ़ आपके ट्रैक किए गए डेटा को केवल अवलोकन के रूप में दिखाते हैं। वे कोई स्थिति का निदान नहीं करते हैं।",
    },
  }

  const t = content[language]

  // Sample data for demonstration
  const painData = [
    { week: "Week 1", pelvic: 3, back: 2, leg: 1 },
    { week: "Week 2", pelvic: 4, back: 3, leg: 2 },
    { week: "Week 3", pelvic: 7, back: 6, leg: 4 },
    { week: "Week 4", pelvic: 6, back: 5, leg: 3 },
    { week: "Week 5", pelvic: 5, back: 4, leg: 2 },
    { week: "Week 6", pelvic: 3, back: 2, leg: 1 },
  ]

  const moodData = [
    { day: "Mon", mood: 6, energy: 5, fatigue: 4 },
    { day: "Tue", mood: 5, energy: 4, fatigue: 5 },
    { day: "Wed", mood: 4, energy: 3, fatigue: 6 },
    { day: "Thu", mood: 3, energy: 2, fatigue: 7 },
    { day: "Fri", mood: 5, energy: 4, fatigue: 5 },
    { day: "Sat", mood: 7, energy: 6, fatigue: 3 },
    { day: "Sun", mood: 7, energy: 7, fatigue: 2 },
  ]

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} userName={user.name} />

      <main className="max-w-7xl mx-auto px-6 py-8 pb-20 lg:pb-8">
        <section className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </section>

        {!user.symptoms || Object.keys(user.symptoms || {}).length === 0 ? (
          <div className="bg-card rounded-3xl border border-border p-12 text-center mb-8">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-2xl font-semibold text-foreground mb-3">{t.noData}</h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">{t.message}</p>
            <Link href="/symptom-profiler" className="btn-primary inline-block">
              {t.startTracking}
            </Link>
          </div>
        ) : (
          <>
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t.sampleCharts}</h2>

              {/* Pain Trends Chart */}
              <div className="bg-card rounded-3xl border border-border p-6 mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">{t.painTrends}</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={painData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="pelvic"
                      stroke="var(--primary)"
                      strokeWidth={2}
                      dot={{ fill: "var(--primary)" }}
                      name={language === "en" ? "Pelvic Pain" : "श्रोणि दर्द"}
                    />
                    <Line
                      type="monotone"
                      dataKey="back"
                      stroke="var(--secondary)"
                      strokeWidth={2}
                      dot={{ fill: "var(--secondary)" }}
                      name={language === "en" ? "Back Pain" : "पीठ दर्द"}
                    />
                    <Line
                      type="monotone"
                      dataKey="leg"
                      stroke="var(--accent)"
                      strokeWidth={2}
                      dot={{ fill: "var(--accent)" }}
                      name={language === "en" ? "Leg Pain" : "पैर दर्द"}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Mood Trends Chart */}
              <div className="bg-card rounded-3xl border border-border p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">{t.moodTrends}</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }} />
                    <Legend />
                    <Bar
                      dataKey="mood"
                      fill="var(--primary)"
                      name={language === "en" ? "Mood" : "मानसिकता"}
                      radius={[8, 8, 0, 0]}
                    />
                    <Bar
                      dataKey="energy"
                      fill="var(--secondary)"
                      name={language === "en" ? "Energy" : "ऊर्जा"}
                      radius={[8, 8, 0, 0]}
                    />
                    <Bar
                      dataKey="fatigue"
                      fill="var(--accent)"
                      name={language === "en" ? "Fatigue" : "थकान"}
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </>
        )}

        {/* Medical Disclaimer */}
        <div className="bg-accent/10 border border-accent/30 rounded-2xl p-6">
          <strong className="block mb-2">{language === "en" ? "Important Note" : "महत्वपूर्ण नोट"}</strong>
          <p className="text-muted-foreground text-sm">{t.disclaimer}</p>
        </div>
      </main>
    </div>
  )
}
