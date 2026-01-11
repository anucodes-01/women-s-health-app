"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"

export default function SettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    cycleReminders: true,
    dataCollection: true,
  })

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
      title: "Settings",
      account: "Account",
      name: "Name",
      email: "Email",
      age: "Age",
      preferences: "Preferences",
      emailNotifications: "Email Notifications",
      cycleReminders: "Cycle Reminders",
      privacy: "Privacy & Data",
      dataCollection: "Allow Anonymous Data Collection",
      privacyNote: "Your health data is encrypted and never shared. You can request data deletion at any time.",
      language: "Language",
      about: "About Aarohi",
      version: "Version 1.0",
      disclaimer:
        "Aarohi is a supportive health companion—not a diagnostic tool. Always consult healthcare professionals for medical concerns.",
      logOut: "Log Out",
    },
    hi: {
      title: "सेटिंग्स",
      account: "खाता",
      name: "नाम",
      email: "ईमेल",
      age: "आयु",
      preferences: "वरीयताएं",
      emailNotifications: "ईमेल सूचनाएं",
      cycleReminders: "चक्र रिमाइंडर",
      privacy: "गोपनीयता और डेटा",
      dataCollection: "अनाम डेटा संग्रह की अनुमति दें",
      privacyNote: "आपका स्वास्थ्य डेटा एन्क्रिप्ट किया गया है और कभी साझा नहीं किया जाता है।",
      language: "भाषा",
      about: "Aarohi के बारे में",
      version: "संस्करण 1.0",
      disclaimer:
        "Aarohi एक सहायक स्वास्थ्य साथी है—एक निदान उपकरण नहीं। चिकित्सा संबंधी चिंताओं के लिए हमेशा स्वास्थ्य सेवा पेशेवरों से परामर्श लें।",
      logOut: "लॉग आउट",
    },
  }

  const t = content[language]

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const handlePreferenceChange = (key: string) => {
    setPreferences({ ...preferences, [key]: !preferences[key as keyof typeof preferences] })
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <AppHeader language={language} onLanguageChange={setLanguage} userName={user.name} />

      <main className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">{t.title}</h1>

        {/* Account Settings */}
        <div className="card-soft mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">{t.account}</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">{t.name}</label>
              <p className="text-foreground font-medium">{user.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">{t.email}</label>
              <p className="text-foreground font-medium">{user.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">{t.age}</label>
              <p className="text-foreground font-medium">
                {user.age} {language === "en" ? "years" : "साल"}
              </p>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="card-soft mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">{t.preferences}</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-foreground">{t.emailNotifications}</label>
              <button
                onClick={() => handlePreferenceChange("emailNotifications")}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ease-out ${
                  preferences.emailNotifications
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {preferences.emailNotifications ? "On" : "Off"}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-foreground">{t.cycleReminders}</label>
              <button
                onClick={() => handlePreferenceChange("cycleReminders")}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ease-out ${
                  preferences.cycleReminders ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {preferences.cycleReminders ? "On" : "Off"}
              </button>
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="card-soft mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">{t.privacy}</h2>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-4">
              <label className="text-foreground">{t.dataCollection}</label>
              <button
                onClick={() => handlePreferenceChange("dataCollection")}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ease-out ${
                  preferences.dataCollection ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {preferences.dataCollection ? "On" : "Off"}
              </button>
            </div>
            <p className="text-sm text-muted-foreground">{t.privacyNote}</p>
          </div>
        </div>

        {/* Language */}
        <div className="card-soft mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">{t.language}</h2>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300 ease-out"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
        </div>

        {/* About */}
        <div className="card-soft mb-6 bg-gradient-to-r from-secondary/10 to-accent/10">
          <h2 className="text-xl font-semibold text-foreground mb-4">{t.about}</h2>
          <p className="text-muted-foreground mb-3">{t.version}</p>
          <p className="text-sm text-muted-foreground">{t.disclaimer}</p>
        </div>

        {/* Actions */}
        <button
          onClick={handleLogout}
          className="w-full px-6 py-3 rounded-full bg-destructive/10 text-destructive hover:bg-destructive/20 font-medium transition-all duration-300 ease-out"
        >
          {t.logOut}
        </button>
      </main>
    </div>
  )
}
