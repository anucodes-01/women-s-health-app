"use client"

import { useState } from "react"
import { MapPin, Clock } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import Link from "next/link"

const doctors = [
  {
    id: 1,
    name: "Dr. Ananya Mehta",
    clinic: "Women's Wellness Clinic",
    distance: "2.1 km",
    area: "Indiranagar",
    availableSlots: ["Tomorrow 11:00 AM", "Friday 4:00 PM"],
  },
  {
    id: 2,
    name: "Dr. Ritu Sharma",
    clinic: "CareHer Gynecology",
    distance: "3.5 km",
    area: "Koramangala",
    availableSlots: ["Today 6:30 PM", "Saturday 10:00 AM"],
  },
  {
    id: 3,
    name: "Dr. Priya Singh",
    clinic: "Holistic Women's Health",
    distance: "1.8 km",
    area: "Whitefield",
    availableSlots: ["Tomorrow 2:00 PM", "Wednesday 9:00 AM"],
  },
  {
    id: 4,
    name: "Dr. Sneha Desai",
    clinic: "City Gynecology Center",
    distance: "4.2 km",
    area: "Banjara Hills",
    availableSlots: ["Friday 3:30 PM", "Sunday 10:30 AM"],
  },
]

export default function DoctorsPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")

  const content = {
    en: {
      title: "Find a Gynecologist",
      subtitle: "Connect with trusted healthcare providers near you",
      distance: "Within 5 km radius",
      book: "Book Appointment",
    },
    hi: {
      title: "एक स्त्री रोग विशेषज्ञ खोजें",
      subtitle: "आपके पास विश्वसनीय स्वास्थ्य सेवा प्रदाताओं से जुड़ें",
      distance: "5 किमी की त्रिज्या के भीतर",
      book: "नियुक्ति बुक करें",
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
          <p className="text-lg text-muted-foreground mb-2">{t.subtitle}</p>
          <p className="text-sm text-muted-foreground">{t.distance}</p>
        </div>

        {/* Map Placeholder */}
        <div className="mb-12 bg-card rounded-3xl p-8 h-80 border border-border flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-primary mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">
              {language === "en" ? "Map view coming soon" : "नक्शा दृश्य जल्द आ रहा है"}
            </p>
          </div>
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="card-soft flex flex-col">
              <h3 className="text-xl font-bold text-primary mb-2">{doctor.name}</h3>
              <p className="text-foreground font-medium mb-4">{doctor.clinic}</p>

              <div className="space-y-3 flex-1 mb-6">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin size={18} />
                  <span>
                    {doctor.area} • {doctor.distance}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-muted-foreground mt-1" />
                  <div className="text-muted-foreground">
                    {doctor.availableSlots.map((slot, i) => (
                      <p key={i}>{slot}</p>
                    ))}
                  </div>
                </div>
              </div>

              <button className="btn-primary w-full">
                <Link href="/book-appointment" className="block w-full">
                  {t.book}
                </Link>
              </button>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-muted rounded-3xl p-8 text-center border border-border">
          <p className="text-muted-foreground">
            {language === "en"
              ? "All doctors are verified healthcare professionals. Always check credentials and reviews before booking."
              : "सभी डॉक्टर सत्यापित स्वास्थ्य सेवा पेशेवर हैं।"}
          </p>
        </div>
      </div>
    </div>
  )
}
