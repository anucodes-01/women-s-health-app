"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"

export default function AboutPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "hi">("en")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    }
  }, [router])

  const content = {
    en: {
      title: "About Aarohi",
      mission: {
        title: "Our Mission",
        text: "Aarohi exists to empower women by creating a safe, judgment-free space to understand their bodies and health journeys. We believe every woman deserves validation, information, and support.",
      },
      why: {
        title: "Why Aarohi?",
        points: [
          "Women's health experiences are often dismissed or minimized. Aarohi listens without judgment.",
          "Understanding your own patterns is the first step toward self-advocacy in healthcare.",
          "Data you create becomes a powerful tool when discussing your health with providers.",
          "Education should be accessible, evidence-based, and free from fear-mongering.",
        ],
      },
      principles: {
        title: "Our Core Principles",
        items: [
          { title: "Never Diagnose", desc: "We support—we never claim to diagnose any condition." },
          { title: "Women-First Design", desc: "Built by those who understand women's health challenges." },
          { title: "Privacy First", desc: "Your data is yours. We encrypt, secure, and never share." },
          { title: "Evidence-Based", desc: "All information is sourced from credible medical literature." },
          { title: "Accessible", desc: "Free to use, available in multiple languages, inclusive design." },
          { title: "Empathetic", desc: "Your feelings are valid. We use supportive, never clinical language." },
        ],
      },
      ethical: {
        title: "Our Ethical Commitment",
        text: "Aarohi operates with deep respect for women's autonomy and health. We never profit from diagnosis, never recommend unnecessary procedures, and never shame you for your body or choices. Our goal is to support your health journey, whatever that looks like.",
      },
    },
    hi: {
      title: "Aarohi के बारे में",
      mission: {
        title: "हमारा मिशन",
        text: "Aarohi महिलाओं को एक सुरक्षित, निर्णय-मुक्त स्थान बनाकर सशक्त बनाने के लिए मौजूद है जहां वे अपने शरीर और स्वास्थ्य यात्रा को समझ सकें। हमारा विश्वास है कि हर महिला को मान्यता, जानकारी और समर्थन का अधिकार है।",
      },
      why: {
        title: "Aarohi क्यों?",
        points: [
          "महिलाओं के स्वास्थ्य अनुभव अक्सर खारिज या कम आंके जाते हैं। Aarohi बिना किसी निर्णय के सुनता है।",
          "अपने स्वयं के पैटर्न को समझना स्वास्थ्य सेवा में आत्म-वकालत की पहली कदम है।",
          "आप जो डेटा बनाते हैं वह अपने स्वास्थ्य प्रदाताओं के साथ चर्चा करते समय एक शक्तिशाली उपकरण बन जाता है।",
          "शिक्षा सुलभ, साक्ष्य-आधारित और भय-मंथन से मुक्त होनी चाहिए।",
        ],
      },
      principles: {
        title: "हमारे मुख्य सिद्धांत",
        items: [
          { title: "कभी निदान न करें", desc: "हम समर्थन करते हैं—हम कभी किसी स्थिति का निदान नहीं करते हैं।" },
          { title: "महिला-पहली डिजाइन", desc: "महिलाओं के स्वास्थ्य चुनौतियों को समझने वालों द्वारा निर्मित।" },
          { title: "गोपनीयता पहले", desc: "आपका डेटा आपका है। हम एन्क्रिप्ट करते हैं, सुरक्षित करते हैं, कभी साझा नहीं करते हैं।" },
          { title: "साक्ष्य-आधारित", desc: "सभी जानकारी विश्वसनीय चिकित्सा साहित्य से प्राप्त है।" },
          { title: "सुलभ", desc: "उपयोग करने के लिए मुफ्त, कई भाषाओं में उपलब्ध, समावेशी डिजाइन।" },
          { title: "सहानुभूतिपूर्ण", desc: "आपकी भावनाएं मान्य हैं। हम सहायक, कभी नैदानिक भाषा का उपयोग करते हैं।" },
        ],
      },
      ethical: {
        title: "हमारी नैतिक प्रतिबद्धता",
        text: "Aarohi महिलाओं की स्वायत्तता और स्वास्थ्य के लिए गहरे सम्मान के साथ काम करता है। हम कभी निदान से लाभ नहीं उठाते हैं, कभी अनावश्यक प्रक्रियाओं की सिफारिश नहीं करते हैं, और कभी आपके शरीर या विकल्पों के लिए आपको शर्मिंदा नहीं करते हैं। हमारा लक्ष्य आपकी स्वास्थ्य यात्रा का समर्थन करना है, जो भी वह दिखे।",
      },
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <main className="max-w-4xl mx-auto px-6 py-8 pb-20 lg:pb-8">
        <h1 className="text-4xl font-bold text-foreground mb-12">{t.title}</h1>

        {/* Mission */}
        <section className="mb-12 card-soft">
          <h2 className="text-2xl font-bold text-primary mb-4">{t.mission.title}</h2>
          <p className="text-lg text-foreground leading-relaxed">{t.mission.text}</p>
        </section>

        {/* Why */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">{t.why.title}</h2>
          <div className="space-y-4">
            {t.why.points.map((point, i) => (
              <div key={i} className="card-soft">
                <p className="text-foreground flex items-start gap-3">
                  <span className="text-primary text-2xl flex-shrink-0">+</span>
                  <span>{point}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Principles */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">{t.principles.title}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.principles.items.map((item, i) => (
              <div key={i} className="card-soft">
                <h3 className="text-lg font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ethical */}
        <section className="card-soft bg-gradient-to-r from-secondary/10 to-accent/10">
          <h2 className="text-2xl font-bold text-foreground mb-4">{t.ethical.title}</h2>
          <p className="text-foreground leading-relaxed">{t.ethical.text}</p>
        </section>
      </main>
    </div>
  )
}
