"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import Link from "next/link"

export default function FeedbackPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [feedback, setFeedback] = useState("")
  const [rating, setRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const content = {
    en: {
      title: "Share Your Feedback",
      subtitle: "Help us improve Aarohi with your insights",
      shareExperience: "Share your experience with Aarohi…",
      rateExperience: "Rate your experience",
      submitBtn: "Submit Feedback",
      thankYouMessage: "Thank you for your feedback!",
      thankYouDesc: "Your insights help us create a better experience for everyone.",
      backHome: "Back to Home",
    },
    hi: {
      title: "अपनी प्रतिक्रिया साझा करें",
      subtitle: "अपनी अंतर्दृष्टि से हमें Aarohi में सुधार करने में मदद करें",
      shareExperience: "Aarohi के साथ अपना अनुभव साझा करें…",
      rateExperience: "अपने अनुभव को रेट करें",
      submitBtn: "प्रतिक्रिया सबमिट करें",
      thankYouMessage: "आपकी प्रतिक्रिया के लिए धन्यवाद!",
      thankYouDesc: "आपकी अंतर्दृष्टि सभी के लिए बेहतर अनुभव बनाने में मदद करती है।",
      backHome: "घर वापस",
    },
  }

  const t = content[language]

  const handleSubmit = () => {
    if (!feedback.trim()) return

    localStorage.setItem(
      "feedbackSubmissions",
      JSON.stringify([
        ...(JSON.parse(localStorage.getItem("feedbackSubmissions") || "[]") || []),
        {
          id: Date.now(),
          feedback,
          rating,
          submittedAt: new Date().toISOString(),
        },
      ]),
    )
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-2xl mx-auto px-6 py-12 pb-20">
        {!submitted ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
              <p className="text-lg text-muted-foreground">{t.subtitle}</p>
            </div>

            <div className="bg-card rounded-3xl border border-border p-8 space-y-8">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-4">{t.rateExperience}</label>
                <div className="flex justify-center gap-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className={`text-4xl transition-all duration-300 ease-out ${
                        rating >= star ? "opacity-100" : "opacity-30 hover:opacity-60"
                      }`}
                      aria-label={`Rate ${star} flowers`}
                    >
                      ✿
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.shareExperience}</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder={t.shareExperience}
                  className="w-full px-4 py-4 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none h-32"
                />
              </div>

              <button onClick={handleSubmit} className="btn-primary w-full">
                {t.submitBtn}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center mb-12">
              <div className="text-6xl mb-6">✓</div>
              <h1 className="text-4xl font-bold text-foreground mb-4">{t.thankYouMessage}</h1>
              <p className="text-lg text-muted-foreground mb-8">{t.thankYouDesc}</p>
            </div>

            <Link href="/dashboard" className="btn-primary block text-center w-full">
              {t.backHome}
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
