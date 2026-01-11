"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"

export default function FAQPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    }
  }, [router])

  const content = {
    en: {
      title: "Frequently Asked Questions",
      subtitle: "Find answers to common questions about Aarohi",
      faqs: [
        {
          id: "what-is-aarohi",
          question: "What is Aarohi?",
          answer:
            "Aarohi is a supportive health companion app designed to help women track symptoms related to endometriosis, PCOS, and PCOD. It is NOT a diagnostic tool and does not replace professional medical advice.",
        },
        {
          id: "is-it-secure",
          question: "Is my data secure?",
          answer:
            "Yes. Your health data is encrypted and stored securely on your device. We never share your personal information with third parties.",
        },
        {
          id: "how-track",
          question: "How do I track my symptoms?",
          answer:
            "Go to the Symptom Profiler section and select symptoms from predefined categories. You can adjust sliders to indicate severity and toggle switches for yes/no symptoms.",
        },
        {
          id: "frequency",
          question: "How often should I track?",
          answer:
            "Track as often as feels right for you—daily, weekly, or whenever you notice symptoms. The more consistent your tracking, the better you can identify patterns.",
        },
        {
          id: "export",
          question: "Can I share my data with my doctor?",
          answer:
            "Yes. You can generate doctor-friendly reports from your Tracking & Analytics page. These reports show your symptom observations without making diagnoses.",
        },
        {
          id: "diagnose",
          question: "Will Aarohi diagnose my condition?",
          answer:
            "No. Aarohi never diagnoses any condition. It only helps you track and understand your symptoms. Always consult a qualified healthcare provider for diagnosis and treatment.",
        },
        {
          id: "languages",
          question: "What languages does Aarohi support?",
          answer:
            "Currently, Aarohi is available in English and Hindi. You can switch languages anytime in the settings.",
        },
        {
          id: "cost",
          question: "Is Aarohi free?",
          answer: "Yes, Aarohi is completely free to use. We believe health support should be accessible to everyone.",
        },
      ],
    },
    hi: {
      title: "अक्सर पूछे जाने वाले प्रश्न",
      subtitle: "Aarohi के बारे में सामान्य प्रश्नों के उत्तर खोजें",
      faqs: [
        {
          id: "what-is-aarohi",
          question: "Aarohi क्या है?",
          answer:
            "Aarohi एक सहायक स्वास्थ्य साथी ऐप है जिसे महिलाओं को एंडोमेट्रियोसिस, पीसीओएस और पीसीओडी से संबंधित लक्षणों को ट्रैक करने में मदद करने के लिए डिज़ाइन किया गया है। यह एक निदान उपकरण नहीं है और पेशेवर चिकित्सा सलाह की जगह नहीं लेता है।",
        },
        {
          id: "is-it-secure",
          question: "क्या मेरा डेटा सुरक्षित है?",
          answer:
            "हां। आपका स्वास्थ्य डेटा एन्क्रिप्ट किया गया है और आपके डिवाइस पर सुरक्षित रूप से संग्रहीत है। हम कभी भी आपकी व्यक्तिगत जानकारी तीसरे पक्षों के साथ साझा नहीं करते हैं।",
        },
        {
          id: "how-track",
          question: "मैं अपने लक्षणों को कैसे ट्रैक करूं?",
          answer:
            "लक्षण प्रोफाइलर सेक्शन पर जाएं और पूर्वनिर्धारित श्रेणियों से लक्षणों का चयन करें। आप गंभीरता को इंगित करने के लिए स्लाइडर समायोजित कर सकते हैं और हां/नहीं लक्षणों के लिए टॉगल स्विच का उपयोग कर सकते हैं।",
        },
        {
          id: "frequency",
          question: "मुझे कितनी बार ट्रैक करना चाहिए?",
          answer:
            "जितना आपके लिए सही लगे उतनी बार ट्रैक करें—दैनिक, साप्ताहिक, या जब भी आप लक्षण नोटिस करें। आपकी ट्रैकिंग जितनी सुसंगत होगी, आप उतने बेहतर पैटर्न की पहचान कर सकते हैं।",
        },
        {
          id: "export",
          question: "क्या मैं अपने डेटा को अपने डॉक्टर के साथ साझा कर सकता हूं?",
          answer: "हां। आप अपने ट्रैकिंग और विश्लेषण पृष्ठ से डॉक्टर-अनुकूल रिपोर्ट बना सकते हैं। ये रिपोर्ट आपकी लक्षण अवलोकन दिखाती हैं।",
        },
        {
          id: "diagnose",
          question: "क्या Aarohi मेरी स्थिति का निदान करेगा?",
          answer:
            "नहीं। Aarohi कभी भी किसी भी स्थिति का निदान नहीं करता है। यह केवल आपको अपने लक्षणों को ट्रैक और समझने में मदद करता है। हमेशा निदान और उपचार के लिए एक योग्य स्वास्थ्य सेवा प्रदाता से परामर्श लें।",
        },
        {
          id: "languages",
          question: "Aarohi किन भाषाओं का समर्थन करता है?",
          answer: "वर्तमान में, Aarohi अंग्रेजी और हिंदी में उपलब्ध है। आप सेटिंग्स में कभी भी भाषा स्विच कर सकते हैं।",
        },
        {
          id: "cost",
          question: "क्या Aarohi मुफ्त है?",
          answer: "हां, Aarohi का उपयोग करना बिल्कुल मुफ्त है। हम मानते हैं कि स्वास्थ्य समर्थन सभी के लिए सुलभ होना चाहिए।",
        },
      ],
    },
  }

  const t = content[language]

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <main className="max-w-3xl mx-auto px-6 py-8">
        <section className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </section>

        <div className="space-y-4">
          {t.faqs.map((faq) => (
            <div
              key={faq.id}
              className="card-soft cursor-pointer transition-all duration-300 ease-out"
              onClick={() => toggleExpand(faq.id)}
            >
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-foreground flex-1">{faq.question}</h3>
                <span className="text-primary text-xl ml-4">{expandedItems.has(faq.id) ? "−" : "+"}</span>
              </div>
              {expandedItems.has(faq.id) && <p className="text-muted-foreground mt-4 leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-accent/10 rounded-2xl border border-accent/30 text-muted-foreground">
          <strong className="block mb-2">{language === "en" ? "Important Note" : "महत्वपूर्ण नोट"}</strong>
          {language === "en"
            ? "Aarohi is not a substitute for professional medical advice. Always consult with a qualified healthcare provider for diagnosis and treatment."
            : "Aarohi पेशेवर चिकित्सा सलाह का विकल्प नहीं है। निदान और उपचार के लिए हमेशा एक योग्य स्वास्थ्य सेवा प्रदाता से परामर्श लें।"}
        </div>
      </main>
    </div>
  )
}
