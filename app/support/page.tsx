"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import Link from "next/link"

export default function SupportPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")

  const content = {
    en: {
      title: "Support & Contact",
      subtitle: "We're here to help you on your health journey",
      contactInfo: "Contact Information",
      phone: "+91 98765 43210",
      email: "support@aarohi.health",
      address: "Bangalore, India",
      hours: "Monday - Friday, 10 AM - 6 PM IST",
      getHelp: "Get Help",
      faq: "FAQ",
      feedback: "Send Feedback",
      resources: "Resources",
      disclaimer: "For medical emergencies, please call your local emergency services.",
    },
    hi: {
      title: "समर्थन और संपर्क",
      subtitle: "हम आपकी स्वास्थ्य यात्रा में आपकी मदद के लिए यहां हैं",
      contactInfo: "संपर्क जानकारी",
      phone: "+91 98765 43210",
      email: "support@aarohi.health",
      address: "बेंगलुरु, भारत",
      hours: "सोमवार - शुक्रवार, 10 AM - 6 PM IST",
      getHelp: "मदद लें",
      faq: "FAQ",
      feedback: "प्रतिक्रिया भेजें",
      resources: "संसाधन",
      disclaimer: "चिकित्सा आपातकाल के लिए, कृपया अपनी स्थानीय आपातकालीन सेवाओं को कॉल करें।",
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-4xl mx-auto px-6 py-12 pb-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-card rounded-3xl border border-border p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">{t.contactInfo}</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-medium text-foreground">{t.phone}</p>
                  <p className="text-sm text-muted-foreground">Call us for immediate support</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-medium text-foreground">{t.email}</p>
                  <p className="text-sm text-muted-foreground">Email us anytime</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-medium text-foreground">{t.address}</p>
                  <p className="text-sm text-muted-foreground">Headquarters</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-medium text-foreground">{t.hours}</p>
                  <p className="text-sm text-muted-foreground">Business hours</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-3xl border border-border p-8 flex flex-col justify-between">
            <h2 className="text-2xl font-bold text-primary mb-6">{t.getHelp}</h2>
            <div className="space-y-4">
              <Link href="/faq" className="btn-primary block text-center">
                {t.faq}
              </Link>
              <Link href="/feedback" className="btn-secondary block text-center">
                {t.feedback}
              </Link>
              <Link href="/resources" className="btn-primary block text-center">
                {t.resources}
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-accent/10 border border-accent/30 rounded-3xl p-8 text-center">
          <p className="text-muted-foreground">{t.disclaimer}</p>
        </div>
      </div>
    </div>
  )
}
