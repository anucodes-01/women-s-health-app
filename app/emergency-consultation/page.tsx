"use client"

import { useState } from "react"
import { AlertTriangle } from "lucide-react"
import { AppHeader } from "@/components/app-header"

const timeSlots = [
  "Today 3:00 PM",
  "Today 4:30 PM",
  "Today 6:00 PM",
  "Tomorrow 10:00 AM",
  "Tomorrow 2:00 PM",
  "Tomorrow 5:00 PM",
]

export default function EmergencyConsultationPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [step, setStep] = useState<"select" | "confirm">("select")

  const content = {
    en: {
      title: "Emergency Virtual Consultation",
      warning: "For Urgent Concerns Only",
      disclaimer:
        "This is NOT a replacement for emergency services. If you experience severe symptoms, chest pain, or difficulty breathing, call emergency services immediately.",
      subtitle: "Connect with a gynecologist within hours for urgent health concerns",
      selectTime: "Select Available Time Slot",
      confirm: "Confirm Booking",
      booking: "Booking Consultation...",
      cancel: "Cancel",
      back: "Back to Slots",
    },
    hi: {
      title: "आपातकालीन आभासी परामर्श",
      warning: "केवल तत्काल चिंताओं के लिए",
      disclaimer: "यह आपातकालीन सेवाओं का विकल्प नहीं है।",
      subtitle: "तत्काल स्वास्थ्य चिंताओं के लिए घंटों के भीतर एक स्त्री रोग विशेषज्ञ से जुड़ें",
      selectTime: "उपलब्ध समय स्लॉट चुनें",
      confirm: "बुकिंग की पुष्टि करें",
      booking: "परामर्श बुक किया जा रहा है...",
      cancel: "रद्द करें",
      back: "स्लॉट पर वापस जाएं",
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Warning Banner */}
        <div className="mb-8 bg-destructive/10 border-2 border-destructive rounded-3xl p-6 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-destructive mb-2">{t.warning}</h3>
            <p className="text-sm text-foreground">{t.disclaimer}</p>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        {/* Time Slot Selection */}
        {step === "select" && (
          <div className="card-soft">
            <h2 className="text-2xl font-bold text-primary mb-6">{t.selectTime}</h2>
            <div className="grid grid-cols-2 gap-4">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => {
                    setSelectedSlot(slot)
                    setStep("confirm")
                  }}
                  className={`p-4 rounded-2xl font-medium transition-all duration-300 ease-out ${
                    selectedSlot === slot
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-primary/20"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Confirmation */}
        {step === "confirm" && selectedSlot && (
          <div className="card-soft">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                  ✓
                </div>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {language === "en" ? "Confirm Your Booking" : "अपनी बुकिंग की पुष्टि करें"}
              </h2>
              <p className="text-muted-foreground">{selectedSlot}</p>
            </div>

            <div className="bg-muted rounded-2xl p-6 mb-8 space-y-3">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase">
                  {language === "en" ? "Consultation Type" : "परामर्श प्रकार"}
                </p>
                <p className="text-foreground font-medium">
                  {language === "en" ? "Video Consultation - 30 min" : "वीडियो परामर्श - 30 मिनट"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase">
                  {language === "en" ? "Platform" : "मंच"}
                </p>
                <p className="text-foreground font-medium">Aarohi Telehealth</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep("select")} className="flex-1 btn-secondary">
                {t.back}
              </button>
              <button className="flex-1 btn-primary">{t.confirm}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
