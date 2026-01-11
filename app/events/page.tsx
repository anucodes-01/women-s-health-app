"use client"

import { useState } from "react"
import { Calendar, MapPin } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import Link from "next/link"

const events = [
  {
    id: 1,
    title: "Women's Hormonal Health Workshop",
    date: "15 Oct 2026",
    time: "3:00 PM - 5:00 PM",
    location: "Bangalore",
    mode: "Offline",
    description: "Learn about hormonal cycles, their impact on your health, and practical management strategies.",
  },
  {
    id: 2,
    title: "Endometriosis Awareness Webinar",
    date: "22 Oct 2026",
    time: "7:00 PM - 8:30 PM",
    location: "Online",
    mode: "Online",
    description:
      "Join our expert gynecologist for an in-depth discussion on endometriosis, diagnosis, and treatment options.",
  },
  {
    id: 3,
    title: "PCOS/PCOD Management Session",
    date: "29 Oct 2026",
    time: "2:00 PM - 3:30 PM",
    location: "Hyderabad",
    mode: "Offline",
    description: "Comprehensive guide on managing PCOS/PCOD through lifestyle, nutrition, and medical support.",
  },
  {
    id: 4,
    title: "Nutrition for Women's Health",
    date: "5 Nov 2026",
    time: "6:00 PM - 7:30 PM",
    location: "Online",
    mode: "Online",
    description: "Nutritionist-led session on anti-inflammatory foods and cycle-aware nutrition planning.",
  },
  {
    id: 5,
    title: "Stress & Mental Health Awareness",
    date: "12 Nov 2026",
    time: "4:00 PM - 5:30 PM",
    location: "Delhi",
    mode: "Offline",
    description:
      "Holistic approach to managing stress, anxiety, and emotional well-being during different cycle phases.",
  },
  {
    id: 6,
    title: "Aarohi User Community Meetup",
    date: "19 Nov 2026",
    time: "6:30 PM - 8:00 PM",
    location: "Bangalore",
    mode: "Offline",
    description: "Connect with other Aarohi users, share experiences, and build a supportive community.",
  },
]

export default function EventsPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")

  const content = {
    en: {
      title: "Upcoming Events",
      subtitle: "Learn, connect, and grow with the Aarohi community",
      learn: "Learn More",
      register: "Register Now",
    },
    hi: {
      title: "आने वाली घटनाएं",
      subtitle: "Aarohi समुदाय के साथ सीखें, जुड़ें और बढ़ें",
      learn: "और जानें",
      register: "अभी पंजीकरण करें",
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {events.map((event) => (
            <div key={event.id} className="card-soft flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-primary flex-1">{event.title}</h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-2 ${
                    event.mode === "Online" ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"
                  }`}
                >
                  {event.mode}
                </span>
              </div>

              <p className="text-muted-foreground mb-4">{event.description}</p>

              <div className="space-y-2 flex-1 mb-6">
                <div className="flex items-center gap-3 text-foreground">
                  <Calendar size={18} />
                  <span className="text-sm">{event.date}</span>
                </div>
                <div className="flex items-center gap-3 text-foreground text-sm ml-6">{event.time}</div>
                <div className="flex items-center gap-3 text-foreground">
                  <MapPin size={18} />
                  <span className="text-sm">{event.location}</span>
                </div>
              </div>

              <button className="btn-primary w-full">
                <Link href="/register-event" className="block w-full">
                  {t.register}
                </Link>
              </button>
            </div>
          ))}
        </div>

        {/* Community Note */}
        <div className="bg-card rounded-3xl p-8 text-center border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            {language === "en" ? "Want to Host an Event?" : "क्या आप एक इवेंट होस्ट करना चाहते हैं?"}
          </h3>
          <p className="text-muted-foreground mb-6">
            {language === "en"
              ? "We're always looking to partner with healthcare providers, wellness experts, and community advocates."
              : "हम हमेशा स्वास्थ्य सेवा प्रदाताओं, wellness विशेषज्ञों और समुदाय के साथ भागीदारी के लिए तलाश कर रहे हैं।"}
          </p>
          <Link href="/collaborate">
            <button className="btn-primary">{language === "en" ? "Collaborate With Us" : "हमारे साथ सहयोग करें"}</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
