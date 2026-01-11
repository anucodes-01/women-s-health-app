"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import { InsightCard } from "@/components/insight-card"

interface UserData {
  name: string
  email: string
  age: string
  createdAt: string
  symptoms: any[]
}

export default function Dashboard() {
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
      welcome: "Welcome to your health journey",
      subtitle: "Aarohi is here to support you every step of the way",
      quickActions: {
        title: "Quick Actions",
        track: {
          title: "Track Symptoms",
          desc: "Log your symptoms with precision",
        },
        learn: {
          title: "Learn & Explore",
          desc: "Discover educational modules",
        },
        insights: {
          title: "View Insights",
          desc: "See your trends and patterns",
        },
      },
      insights: {
        title: "Soft Insights",
        cards: [
          {
            title: "Understanding Your Body",
            message:
              "Every person's journey is unique. By tracking your symptoms, you're creating a valuable record to understand your own patterns.",
            variant: "default",
          },
          {
            title: "You Are Not Alone",
            message:
              "Millions of women experience these symptoms. Your feelings are valid, and seeking support is a sign of strength.",
            variant: "info",
          },
          {
            title: "Data for Your Doctor",
            message:
              "The data you log here can be incredibly helpful when consulting with healthcare providers. You're building your own health story.",
            variant: "highlight",
          },
        ],
      },
      reminder: {
        title: "Important Reminder",
        message:
          "This platform supports your health journey but does not diagnose or treat conditions. Always consult a qualified healthcare provider.",
      },
      nav: {
        profiler: "Symptom Profiler",
        modules: "Learning Modules",
        tracking: "Tracking & Analytics",
        resources: "Resources",
        settings: "Settings",
        logout: "Log Out",
      },
    },
    hi: {
      welcome: "आपकी स्वास्थ्य यात्रा में आपका स्वागत है",
      subtitle: "Aarohi आपकी हर कदम पर साथ है",
      quickActions: {
        title: "त्वरित कार्य",
        track: {
          title: "लक्षण ट्रैक करें",
          desc: "अपने लक्षणों को सटीकता से लॉग करें",
        },
        learn: {
          title: "जानें और अन्वेषण करें",
          desc: "शैक्षिक मॉड्यूल खोजें",
        },
        insights: {
          title: "अंतर्दृष्टि देखें",
          desc: "अपनी प्रवृत्तियां और पैटर्न देखें",
        },
      },
      insights: {
        title: "कोमल अंतर्दृष्टि",
        cards: [
          {
            title: "अपने शरीर को समझना",
            message:
              "हर व्यक्ति की यात्रा अनोखी है। आपके लक्षणों को ट्रैक करके, आप अपने स्वयं के पैटर्न को समझने के लिए एक मूल्यवान रिकॉर्ड बना रहे हैं।",
            variant: "default",
          },
          {
            title: "आप अकेले नहीं हैं",
            message: "लाखों महिलाएं इन लक्षणों का अनुभव करती हैं। आपकी भावनाएं वैध हैं, और समर्थन मांगना शक्ति का संकेत है।",
            variant: "info",
          },
          {
            title: "आपके डॉक्टर के लिए डेटा",
            message: "आप यहां जो डेटा लॉग करते हैं वह स्वास्थ्य सेवा प्रदाताओं से परामर्श करते समय अविश्वसनीय रूप से सहायक हो सकता है।",
            variant: "highlight",
          },
        ],
      },
      reminder: {
        title: "महत्वपूर्ण अनुस्मारक",
        message:
          "यह प्लेटफॉर्म आपकी स्वास्थ्य यात्रा का समर्थन करता है लेकिन स्थितियों का निदान या उपचार नहीं करता। हमेशा एक योग्य स्वास्थ्य सेवा प्रदाता से परामर्श लें।",
      },
      nav: {
        profiler: "लक्षण प्रोफाइलर",
        modules: "शिक्षा मॉड्यूल",
        tracking: "ट्रैकिंग और विश्लेषण",
        resources: "संसाधन",
        settings: "सेटिंग्स",
        logout: "लॉग आउट",
      },
    },
  }

  const t = content[language]

  if (!user) return null

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} userName={user.name} />

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-card border-r border-border p-6 sticky top-20 h-[calc(100vh-80px)]">
          <nav className="space-y-2">
            <Link
              href="/symptom-profiler"
              className="block px-4 py-3 rounded-xl hover:bg-secondary/10 transition-all duration-300 ease-out text-foreground font-medium"
            >
              {t.nav.profiler}
            </Link>
            <Link
              href="/modules"
              className="block px-4 py-3 rounded-xl hover:bg-secondary/10 transition-all duration-300 ease-out text-foreground font-medium"
            >
              {t.nav.modules}
            </Link>
            <Link
              href="/tracking"
              className="block px-4 py-3 rounded-xl hover:bg-secondary/10 transition-all duration-300 ease-out text-foreground font-medium"
            >
              {t.nav.tracking}
            </Link>
            <Link
              href="/resources"
              className="block px-4 py-3 rounded-xl hover:bg-secondary/10 transition-all duration-300 ease-out text-foreground font-medium"
            >
              {t.nav.resources}
            </Link>
            <Link
              href="/settings"
              className="block px-4 py-3 rounded-xl hover:bg-secondary/10 transition-all duration-300 ease-out text-foreground font-medium"
            >
              {t.nav.settings}
            </Link>
            <button
              onClick={() => {
                localStorage.removeItem("user")
                router.push("/")
              }}
              className="w-full mt-8 px-4 py-3 rounded-xl bg-destructive/10 text-destructive hover:bg-destructive/20 transition-all duration-300 ease-out font-medium text-left"
            >
              {t.nav.logout}
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 py-8 md:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Welcome Section */}
            <section className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.welcome}</h1>
              <p className="text-lg text-muted-foreground">{t.subtitle}</p>
            </section>

            {/* Quick Actions */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t.quickActions.title}</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Link href="/symptom-profiler" className="card-soft group">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-all duration-300 ease-out inline-block">
                    📝
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{t.quickActions.track.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.quickActions.track.desc}</p>
                </Link>

                <Link href="/modules" className="card-soft group">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-all duration-300 ease-out inline-block">
                    📚
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{t.quickActions.learn.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.quickActions.learn.desc}</p>
                </Link>

                <Link href="/tracking" className="card-soft group">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-all duration-300 ease-out inline-block">
                    📊
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{t.quickActions.insights.title}</h3>
                  <p className="text-sm text-muted-foreground">{t.quickActions.insights.desc}</p>
                </Link>
              </div>
            </section>

            {/* Insights */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">{t.insights.title}</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {t.insights.cards.map((card, i) => (
                  <InsightCard key={i} {...card} />
                ))}
              </div>
            </section>

            {/* Medical Reminder */}
            <section className="bg-accent/10 border border-accent/30 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-2">{t.reminder.title}</h3>
              <p className="text-muted-foreground">{t.reminder.message}</p>
            </section>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 flex gap-2 justify-around">
        <Link href="/symptom-profiler" className="flex flex-col items-center gap-1 text-center py-2 flex-1">
          <span className="text-lg">📝</span>
          <span className="text-xs text-foreground">{t.nav.profiler}</span>
        </Link>
        <Link href="/modules" className="flex flex-col items-center gap-1 text-center py-2 flex-1">
          <span className="text-lg">📚</span>
          <span className="text-xs text-foreground">{t.nav.modules}</span>
        </Link>
        <Link href="/tracking" className="flex flex-col items-center gap-1 text-center py-2 flex-1">
          <span className="text-lg">📊</span>
          <span className="text-xs text-foreground">{t.nav.tracking}</span>
        </Link>
        <Link href="/resources" className="flex flex-col items-center gap-1 text-center py-2 flex-1">
          <span className="text-lg">💡</span>
          <span className="text-xs text-foreground">{t.nav.resources}</span>
        </Link>
        <Link href="/settings" className="flex flex-col items-center gap-1 text-center py-2 flex-1">
          <span className="text-lg">⚙️</span>
          <span className="text-xs text-foreground">{t.nav.settings}</span>
        </Link>
      </nav>
    </div>
  )
}
