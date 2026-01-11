"use client"

import type React from "react"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const events = [
  { id: 1, title: "Women's Hormonal Health Workshop", date: "15 Oct 2026", mode: "Offline" },
  { id: 2, title: "Endometriosis Awareness Webinar", date: "22 Oct 2026", mode: "Online" },
  { id: 3, title: "PCOS/PCOD Management Session", date: "29 Oct 2026", mode: "Offline" },
  { id: 4, title: "Nutrition for Women's Health", date: "5 Nov 2026", mode: "Online" },
  { id: 5, title: "Stress & Mental Health Awareness", date: "12 Nov 2026", mode: "Offline" },
  { id: 6, title: "Aarohi User Community Meetup", date: "19 Nov 2026", mode: "Offline" },
]

export default function RegisterEventPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [step, setStep] = useState<"select" | "form" | "confirm">("select")
  const [selectedEvent, setSelectedEvent] = useState<(typeof events)[0] | null>(null)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    consent: false,
  })
  const [registered, setRegistered] = useState(false)

  const content = {
    en: {
      title: "Register for Event",
      selectEvent: "Choose an Event",
      registrationForm: "Registration Details",
      confirmation: "Registration Confirmed",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      consent: "I agree to receive updates and information from Aarohi",
      continueBtn: "Continue",
      registerBtn: "Confirm Registration",
      registrationSuccess: "You've successfully registered for the event!",
      summary: "Registration Summary",
      thankYou: "Thank you for registering!",
      backHome: "Back to Home",
    },
    hi: {
      title: "इवेंट के लिए रजिस्टर करें",
      selectEvent: "एक इवेंट चुनें",
      registrationForm: "पंजीकरण विवरण",
      confirmation: "पंजीकरण की पुष्टि",
      fullName: "पूरा नाम",
      email: "ईमेल पता",
      phone: "फोन नंबर",
      consent: "मैं Aarohi से अपडेट प्राप्त करने के लिए सहमत हूं",
      continueBtn: "जारी रखें",
      registerBtn: "पंजीकरण की पुष्टि करें",
      registrationSuccess: "आप इवेंट के लिए सफलतापूर्वक पंजीकृत हो गए हैं!",
      summary: "पंजीकरण सारांश",
      thankYou: "पंजीकरण के लिए धन्यवाद!",
      backHome: "घर वापस",
    },
  }

  const t = content[language]

  const handleSelectEvent = (event: (typeof events)[0]) => {
    setSelectedEvent(event)
    setStep("form")
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleConfirmRegistration = () => {
    localStorage.setItem(
      "eventRegistrations",
      JSON.stringify([
        ...(JSON.parse(localStorage.getItem("eventRegistrations") || "[]") || []),
        {
          id: Date.now(),
          event: selectedEvent?.title,
          eventDate: selectedEvent?.date,
          ...formData,
          registeredAt: new Date().toISOString(),
        },
      ]),
    )
    setRegistered(true)
    setStep("confirm")
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-4xl mx-auto px-6 py-12 pb-20">
        {step === "select" && (
          <>
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.selectEvent}</h1>
              <p className="text-muted-foreground">Select an event to register</p>
            </div>

            <div className="space-y-4">
              {events.map((event) => (
                <button
                  key={event.id}
                  onClick={() => handleSelectEvent(event)}
                  className="card-soft text-left hover:shadow-lg transition-all duration-300 ease-out w-full"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-primary mb-1">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {event.date} • {event.mode}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-primary">{t.continueBtn}</span>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === "form" && (
          <>
            <button
              onClick={() => {
                setStep("select")
                setSelectedEvent(null)
              }}
              className="flex items-center gap-2 text-primary mb-8 hover:opacity-80 transition-all duration-300 ease-out"
            >
              <ChevronLeft size={20} />
              {t.selectEvent}
            </button>

            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.registrationForm}</h1>
              <p className="text-muted-foreground">Registering for {selectedEvent?.title}</p>
            </div>

            <div className="bg-card rounded-3xl border border-border p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.fullName}</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleFormChange}
                  placeholder="Your full name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.email}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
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
                  onChange={handleFormChange}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleFormChange}
                  className="w-5 h-5 rounded accent-primary"
                />
                <span className="text-sm text-muted-foreground">{t.consent}</span>
              </label>

              <button onClick={handleConfirmRegistration} className="btn-primary w-full">
                {t.registerBtn}
              </button>
            </div>
          </>
        )}

        {step === "confirm" && registered && (
          <>
            <div className="text-center mb-12">
              <div className="text-6xl mb-6">✓</div>
              <h1 className="text-4xl font-bold text-foreground mb-4">{t.confirmation}</h1>
              <p className="text-lg text-muted-foreground mb-8">{t.registrationSuccess}</p>
            </div>

            <div className="bg-card rounded-3xl border border-border p-8 mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">{t.summary}</h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Event:</span>
                  <span className="text-foreground font-medium">{selectedEvent?.title}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span className="text-foreground font-medium">{selectedEvent?.date}</span>
                </div>
                <div className="flex justify-between">
                  <span>Name:</span>
                  <span className="text-foreground font-medium">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Email:</span>
                  <span className="text-foreground font-medium">{formData.email}</span>
                </div>
              </div>
            </div>

            <p className="text-center text-muted-foreground mb-8">{t.thankYou}</p>

            <Link href="/dashboard" className="btn-primary block text-center w-full">
              {t.backHome}
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
