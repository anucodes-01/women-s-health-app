"use client"

import type React from "react"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

const doctors = [
  { id: 1, name: "Dr. Ananya Mehta", clinic: "Women's Wellness Clinic" },
  { id: 2, name: "Dr. Ritu Sharma", clinic: "CareHer Gynecology" },
  { id: 3, name: "Dr. Priya Singh", clinic: "Holistic Women's Health" },
  { id: 4, name: "Dr. Sneha Desai", clinic: "City Gynecology Center" },
]

const appointmentTypes = ["In-person", "Virtual Consultation"]
const timeSlots = ["9:00 AM", "10:30 AM", "2:00 PM", "4:00 PM"]
const visitReasons = [
  "General Check-up",
  "Period Pain",
  "PCOS Consultation",
  "Irregular Cycles",
  "Hormonal Issues",
  "Other",
]

export default function BookAppointmentPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [step, setStep] = useState<"select" | "form" | "confirm">("select")
  const [selectedDoctor, setSelectedDoctor] = useState<{ id: number; name: string; clinic: string } | null>(null)
  const [formData, setFormData] = useState({
    appointmentType: "",
    preferredDate: "",
    preferredTime: "",
    reasonForVisit: "",
    notes: "",
    email: "",
    phone: "",
  })
  const [confirmed, setConfirmed] = useState(false)

  const content = {
    en: {
      title: "Book an Appointment",
      selectDoctor: "Select a Doctor",
      bookingForm: "Appointment Details",
      confirmation: "Booking Confirmed",
      backToDoctors: "Back to Doctors",
      appointmentType: "Appointment Type",
      preferredDate: "Preferred Date",
      preferredTime: "Preferred Time",
      reasonForVisit: "Reason for Visit",
      notes: "Additional Notes (Optional)",
      email: "Email Address",
      phone: "Phone Number",
      continueBtn: "Continue",
      confirmBtn: "Confirm Booking",
      bookingSuccess: "Your appointment has been successfully booked!",
      summary: "Appointment Summary",
      thankYou: "Thank you for booking with Aarohi.",
      backHome: "Back to Home",
    },
    hi: {
      title: "नियुक्ति बुक करें",
      selectDoctor: "डॉक्टर चुनें",
      bookingForm: "नियुक्ति विवरण",
      confirmation: "बुकिंग की पुष्टि",
      backToDoctors: "डॉक्टरों के पास वापस",
      appointmentType: "नियुक्ति का प्रकार",
      preferredDate: "पसंदीदा तारीख",
      preferredTime: "पसंदीदा समय",
      reasonForVisit: "मिलने का कारण",
      notes: "अतिरिक्त नोट्स (वैकल्पिक)",
      email: "ईमेल पता",
      phone: "फोन नंबर",
      continueBtn: "जारी रखें",
      confirmBtn: "बुकिंग की पुष्टि करें",
      bookingSuccess: "आपकी नियुक्ति सफलतापूर्वक बुक की जा चुकी है!",
      summary: "नियुक्ति सारांश",
      thankYou: "Aarohi के साथ बुकिंग के लिए धन्यवाद।",
      backHome: "घर वापस",
    },
  }

  const t = content[language]

  const handleSelectDoctor = (doctor: (typeof doctors)[0]) => {
    setSelectedDoctor(doctor)
    setStep("form")
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleConfirmBooking = () => {
    localStorage.setItem(
      "appointments",
      JSON.stringify([
        ...(JSON.parse(localStorage.getItem("appointments") || "[]") || []),
        {
          id: Date.now(),
          doctor: selectedDoctor?.name,
          clinic: selectedDoctor?.clinic,
          ...formData,
          bookedAt: new Date().toISOString(),
        },
      ]),
    )
    setConfirmed(true)
    setStep("confirm")
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <div className="max-w-4xl mx-auto px-6 py-12 pb-20">
        {step === "select" && (
          <>
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.selectDoctor}</h1>
              <p className="text-muted-foreground">Choose a healthcare provider to book your appointment</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {doctors.map((doctor) => (
                <button
                  key={doctor.id}
                  onClick={() => handleSelectDoctor(doctor)}
                  className="card-soft text-left hover:shadow-lg transition-all duration-300 ease-out"
                >
                  <h3 className="text-xl font-bold text-primary mb-1">{doctor.name}</h3>
                  <p className="text-muted-foreground mb-4">{doctor.clinic}</p>
                  <span className="text-sm font-medium text-primary">{t.continueBtn}</span>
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
                setSelectedDoctor(null)
              }}
              className="flex items-center gap-2 text-primary mb-8 hover:opacity-80 transition-all duration-300 ease-out"
            >
              <ChevronLeft size={20} />
              {t.backToDoctors}
            </button>

            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">{t.bookingForm}</h1>
              <p className="text-muted-foreground">Booking with {selectedDoctor?.name}</p>
            </div>

            <div className="bg-card rounded-3xl border border-border p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.appointmentType}</label>
                <select
                  name="appointmentType"
                  value={formData.appointmentType}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select appointment type</option>
                  {appointmentTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.preferredDate}</label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.preferredTime}</label>
                <select
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select time slot</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.reasonForVisit}</label>
                <select
                  name="reasonForVisit"
                  value={formData.reasonForVisit}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select reason</option>
                  {visitReasons.map((reason) => (
                    <option key={reason} value={reason}>
                      {reason}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t.notes}</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleFormChange}
                  placeholder="Any additional information for your doctor..."
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none h-24"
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

              <button onClick={handleConfirmBooking} className="btn-primary w-full">
                {t.confirmBtn}
              </button>
            </div>
          </>
        )}

        {step === "confirm" && confirmed && (
          <>
            <div className="text-center mb-12">
              <div className="text-6xl mb-6">✓</div>
              <h1 className="text-4xl font-bold text-foreground mb-4">{t.confirmation}</h1>
              <p className="text-lg text-muted-foreground mb-8">{t.bookingSuccess}</p>
            </div>

            <div className="bg-card rounded-3xl border border-border p-8 mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">{t.summary}</h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Doctor:</span>
                  <span className="text-foreground font-medium">{selectedDoctor?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Clinic:</span>
                  <span className="text-foreground font-medium">{selectedDoctor?.clinic}</span>
                </div>
                <div className="flex justify-between">
                  <span>Type:</span>
                  <span className="text-foreground font-medium">{formData.appointmentType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span className="text-foreground font-medium">{formData.preferredDate}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time:</span>
                  <span className="text-foreground font-medium">{formData.preferredTime}</span>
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
