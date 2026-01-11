"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { AarohiLogo } from "./aarohi-logo"
import { Menu, X } from "lucide-react"
import { useState } from "react"

interface AppHeaderProps {
  language: "en" | "hi"
  onLanguageChange: (lang: "en" | "hi") => void
  userName?: string
  showBackButton?: boolean
}

export function AppHeader({ language, onLanguageChange, userName, showBackButton = true }: AppHeaderProps) {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "/modules", label: language === "en" ? "Learn" : "जानें" },
    { href: "/tracking", label: language === "en" ? "Track" : "ट्रैक करें" },
    { href: "/resources", label: language === "en" ? "Resources" : "संसाधन" },
    { href: "/doctors", label: language === "en" ? "Find Doctor" : "डॉक्टर खोजें" },
    { href: "/events", label: language === "en" ? "Events" : "इवेंट्स" },
    { href: "/community", label: language === "en" ? "Community" : "समुदाय" },
    { href: "/feedback", label: language === "en" ? "Feedback" : "प्रतिक्रिया" },
    { href: "/support", label: language === "en" ? "Support" : "समर्थन" },
    { href: "/collaborate", label: language === "en" ? "Collaborate" : "सहयोग" },
  ]

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-muted rounded-full transition-all duration-300 ease-out active:scale-95 text-foreground"
              aria-label="Go back"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <Link href="/" className="flex items-center gap-2">
            <AarohiLogo />
            <span className="font-bold text-primary hidden sm:inline">Aarohi</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-all duration-300 ease-out rounded-lg hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {userName && (
            <span className="text-foreground text-sm font-medium hidden sm:inline">Welcome, {userName}</span>
          )}
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as "en" | "hi")}
            className="px-3 py-1.5 rounded-full bg-secondary/10 text-foreground border border-border text-sm transition-all duration-300 ease-out"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-full transition-all duration-300 ease-out"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border bg-card">
          <div className="px-6 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 text-foreground hover:text-primary transition-all duration-300 ease-out rounded-lg hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
