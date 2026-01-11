"use client"

import type React from "react"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import Link from "next/link"

export default function CollaboratePage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [formData, setFormData] = useState({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    collaborationDetails: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const content = {
    en: {
      title: "Collaborate With Us",
      subtitle: "Join us in making women's health care more accessible",
      collaborationForm: "Collaboration Form",
      fullName: "Full Name",
      organization: "Organization / Individual",
      email: "Email Address",
      phone: "Phone Number (Optional)",
      collaborationDetails: "Collaboration Details",
      collaborationPlaceholder: "Tell us how you'd like to collaborate with Aarohi…",
      submitBtn: "Submit",
      successMessage: "Thank you for reaching out. Our team will contact you soon.",
      successDesc: "We appreciate your interest in collaborating with Aarohi.",
      backHome: "Back to Home",
    },
    hi: {
      title: "हमारे साथ सहयोग करें",
      subtitle: "महिलाओं की स्वास्थ्य सेवा को अधिक सुलभ बनाने में हमारे साथ जुड़ें",
      collaborationForm: "सहयोग फॉर्म",
      fullName: "पूरा नाम",
      organization: "संगठन / व्यक्ति",
      email: "ईमेल पता",
      phone: "फोन नंबर (वैकल्पिक)",
      collaborationDetails: "सहयोग विवरण",
      collaborationPlaceholder: "हमें बताएं कि आप Aarohi के साथ कैसे सहयोग करना चाहते हैं…",
      submitBtn: "सबमिट करें",
      successMessage: "हमसे संपर्क करने के लिए धन्यवाद। हमारी टीम जल्द ही आपसे संपर्क करेगी।",
      successDesc: "हम Aarohi के साथ सहयोग करने में आपकी रुचि की सराहना करते हैं।",
      backHome: "घर वापस",
    },
  }

  const t = content[language]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = () => {
    if (!formData.fullName || !formData.email || !formData.collaborationDetails) return

    localStorage.setItem(
      "collaborationRequests",
      JSON.stringify([
        ...(JSON.parse(localStorage.getItem("collaborationRequests") || "[]") || []),
        {
          id: Date.now(),
          ...formData,
          submittedAt: new Date().toISOString(),
        },
      ]),
    )
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-4xl mx-auto px-6 py-12 pb-20">
        {!submitted ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
              <p className="text-lg text-muted-foreground">{t.subtitle}</p>
            </div>

            <div className="bg-card rounded-3xl border border-border p-8 space-y-6">
              <h2 className="text-2xl font-bold text-primary">{t.collaborationForm}</h2>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.fullName}</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.organization}</label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Your organization or name"
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.email}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.phone}</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.collaborationDetails}</label>
                <textarea
                  name="collaborationDetails"
                  value={formData.collaborationDetails}
                  onChange={handleChange}
                  placeholder={t.collaborationPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none h-32"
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
              <h1 className="text-4xl font-bold text-foreground mb-4">{t.title}</h1>
              <p className="text-lg text-muted-foreground mb-2">{t.successMessage}</p>
              <p className="text-muted-foreground">{t.successDesc}</p>
            </div>

            <Link href="/dashboard" className="btn-primary block text-center w-full max-w-xs mx-auto">
              {t.backHome}
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
