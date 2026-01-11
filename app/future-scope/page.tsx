"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import Link from "next/link"

export default function FutureScopePage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")

  const content = {
    en: {
      title: "Future Scope & Improvements",
      subtitle: "Our commitment to continuous innovation",
      planned: {
        heading: "Planned Enhancements",
        description: "Features we're actively developing to deepen your health insights:",
        items: [
          "Advanced period tracking with predictive insights",
          "Hormonal health tracking with cycle phase correlation",
          "Mood, energy, and fatigue analytics dashboards",
          "Weight and metabolic trend tracking",
          "Diet and nutrition tracking integration",
          "Cycle-phase-based personalized recommendations",
          "Automated doctor-ready health reports",
          "Personalized insights using long-term data trends",
        ],
      },
      growth: {
        heading: "User-Centric Growth Ideas",
        description: "Features shaped by your feedback and needs:",
        items: [
          "Smart reminder notifications for tracking and wellness",
          "Enhanced accessibility features for all users",
          "Language expansion to reach more communities",
          "Deeper analytics dashboards with exportable reports",
          "Integration with wearable health devices",
        ],
      },
    },
    hi: {
      title: "भविष्य का दायरा और सुधार",
      subtitle: "निरंतर नवाचार के प्रति हमारी प्रतिबद्धता",
      planned: {
        heading: "योजनाबद्ध संवर्धन",
        description: "ऐसी सुविधाएं जो हम सक्रिय रूप से विकसित कर रहे हैं:",
        items: [
          "भविष्यवाणीपूर्ण अंतर्दृष्टि के साथ उन्नत अवधि ट्रैकिंग",
          "चक्र चरण सहसंबंध के साथ हार्मोनल स्वास्थ्य ट्रैकिंग",
          "मनोदशा, ऊर्जा और थकान विश्लेषण डैशबोर्ड",
          "वजन और चयापचय प्रवृत्ति ट्रैकिंग",
          "आहार और पोषण ट्रैकिंग एकीकरण",
          "चक्र चरण आधारित व्यक्तिगत सिफारिशें",
          "स्वचालित चिकित्सक-तैयार स्वास्थ्य रिपोर्ट",
          "दीर्घकालिक डेटा प्रवृत्तियों का उपयोग करके व्यक्तिगत अंतर्दृष्टि",
        ],
      },
      growth: {
        heading: "उपयोगकर्ता-केंद्रित विकास विचार",
        description: "आपकी प्रतिक्रिया और आवश्यकताओं द्वारा आकार दी गई सुविधाएं:",
        items: [
          "ट्रैकिंग और wellness के लिए स्मार्ट रिमाइंडर नोटिफिकेशन",
          "सभी उपयोगकर्ताओं के लिए बेहतर पहुंच सुविधाएं",
          "अधिक समुदायों तक पहुंचने के लिए भाषा विस्तार",
          "निर्यात करने योग्य रिपोर्ट के साथ गहरे विश्लेषण डैशबोर्ड",
          "पहनने योग्य स्वास्थ्य उपकरणों के साथ एकीकरण",
        ],
      },
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Planned Enhancements */}
          <div className="card-soft">
            <h2 className="text-2xl font-bold text-primary mb-4">{t.planned.heading}</h2>
            <p className="text-muted-foreground mb-6">{t.planned.description}</p>
            <ul className="space-y-3">
              {t.planned.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">●</span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* User-Centric Growth */}
          <div className="card-soft">
            <h2 className="text-2xl font-bold text-primary mb-4">{t.growth.heading}</h2>
            <p className="text-muted-foreground mb-6">{t.growth.description}</p>
            <ul className="space-y-3">
              {t.growth.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-secondary font-bold mt-1">●</span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-card rounded-3xl p-8 text-center border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {language === "en" ? "Have Feature Ideas?" : "क्या आपके पास सुविधा विचार हैं?"}
          </h3>
          <p className="text-muted-foreground mb-6">
            {language === "en"
              ? "Your feedback shapes Aarohi. Share your ideas to help us build the features that matter most to you."
              : "आपकी प्रतिक्रिया Aarohi को आकार देती है। हमें अपने विचार साझा करें।"}
          </p>
          <Link href="/feedback">
            <button className="btn-primary">{language === "en" ? "Send Feedback" : "प्रतिक्रिया भेजें"}</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
