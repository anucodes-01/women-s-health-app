"use client"

import Link from "next/link"
import { useState } from "react"
import { AarohiLogo } from "@/components/aarohi-logo"
import { Calendar, Users, Zap, MapPin } from "lucide-react"

export default function LandingPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en")

  const content = {
    en: {
      nav: { about: "About", learn: "Learn", faq: "FAQ" },
      hero: {
        headline: "Understanding Your Body, Step by Step",
        subheading:
          "Welcome to Aarohi—a supportive space to track, learn, and feel heard about endometriosis, PCOS, and PCOD.",
      },
      problem: {
        title: "Your Pain Deserves Understanding",
        desc: "Millions of women experience symptoms—irregular cycles, chronic pain, hormonal changes. For too long, these experiences go unvalidated. We believe in creating space for your health journey with care and compassion.",
      },
      what: {
        title: "What Aarohi Offers",
        features: [
          {
            title: "Gentle Symptom Tracking",
            desc: "Record your symptoms with precision using our intuitive, supportive interface.",
          },
          {
            title: "Body Insights & Patterns",
            desc: "Understand trends in your cycle, pain, mood, and energy over time.",
          },
          {
            title: "Deep Learning Modules",
            desc: "Explore comprehensive, medically-reviewed information on endometriosis, PCOS, PCOD, and hormonal health.",
          },
          {
            title: "Smart Guidance",
            desc: "Receive gentle, supportive insights on when professional consultation may help.",
          },
        ],
      },
      newFeatures: {
        title: "New & Upcoming",
        subtitle: "Expanded tools to support your health journey",
        items: [
          {
            icon: Users,
            title: "AI-Powered Chatbot",
            desc: "Get personalized guidance and answers to common health questions anytime.",
          },
          {
            icon: MapPin,
            title: "Doctor Finder",
            desc: "Discover and book appointments with trusted gynecologists near you.",
          },
          {
            icon: Calendar,
            title: "Community Events",
            desc: "Join educational workshops, webinars, and support groups.",
          },
          {
            icon: Zap,
            title: "Emergency Consultation",
            desc: "Connect with healthcare providers within hours for urgent concerns.",
          },
        ],
      },
      how: {
        title: "How It Works",
        steps: [
          "Create your secure, private account",
          "Complete your health profile",
          "Track symptoms as you experience them",
          "Discover patterns and insights",
          "Share data with your healthcare provider when ready",
        ],
      },
      trust: {
        title: "Built on Women-First Principles",
        points: [
          "Never diagnoses—only supports",
          "Your data is always private and encrypted",
          "Designed by and for women",
          "Available in multiple languages",
          "No clinical alarmism—only empathy",
        ],
      },
      cta: {
        primary: "Begin Your Journey",
        secondary: "Learn More",
      },
      footer: "Aarohi © 2025. A supportive companion, never a medical substitute.",
    },
    hi: {
      nav: { about: "परिचय", learn: "जानें", faq: "सामान्य प्रश्न" },
      hero: {
        headline: "अपने शरीर को समझें, कदम दर कदम",
        subheading:
          "Aarohi में आपका स्वागत है—एंडोमेट्रियोसिस, पीसीओएस और पीसीओडी के बारे में सीखने और समर्थन पाने के लिए एक सहायक स्थान।",
      },
      problem: {
        title: "आपकी पीड़ा समझदारी की योग्य है",
        desc: "लाखों महिलाएं लक्षणों का अनुभव करती हैं—अनियमित चक्र, पुरानी पीड़ा, हार्मोनल परिवर्तन। बहुत समय तक, इन अनुभवों को मान्यता नहीं दी जाती। हम आपकी स्वास्थ्य यात्रा के लिए देखभाल और सहानुभूति के साथ एक स्थान बनाने में विश्वास करते हैं।",
      },
      what: {
        title: "Aarohi क्या प्रदान करता है",
        features: [
          { title: "कोमल लक्षण ट्रैकिंग", desc: "हमारे सहज, सहायक इंटरफेस का उपयोग करके अपने लक्षणों को सटीकता से रिकॉर्ड करें।" },
          { title: "शरीर की जानकारी और पैटर्न", desc: "समय के साथ आपके चक्र, दर्द, मानसिकता और ऊर्जा में प्रवृत्तियों को समझें।" },
          {
            title: "गहन शिक्षा मॉड्यूल",
            desc: "एंडोमेट्रियोसिस, पीसीओएस, पीसीओडी और हार्मोनल स्वास्थ्य पर व्यापक, चिकित्सकीय-समीक्षा की गई जानकारी का अन्वेषण करें।",
          },
          {
            title: "स्मार्ट मार्गदर्शन",
            desc: "कब व्यावसायिक परामर्श लाभकारी हो सकता है, इस पर कोमल, सहायक अंतर्दृष्टि प्राप्त करें।",
          },
        ],
      },
      newFeatures: {
        title: "नई और आने वाली सुविधाएं",
        subtitle: "आपकी स्वास्थ्य यात्रा का समर्थन करने के लिए विस्तारित उपकरण",
        items: [
          {
            icon: Users,
            title: "AI-संचालित चैटबॉट",
            desc: "किसी भी समय व्यक्तिगत मार्गदर्शन और सामान्य स्वास्थ्य प्रश्नों के उत्तर प्राप्त करें।",
          },
          {
            icon: MapPin,
            title: "डॉक्टर खोजक",
            desc: "आपके पास विश्वसनीय स्त्री रोग विशेषज्ञों को खोजें और नियुक्तियां बुक करें।",
          },
          {
            icon: Calendar,
            title: "समुदाय इवेंट्स",
            desc: "शैक्षणिक कार्यशालाओं, वेबिनार और सहायता समूहों में शामिल हों।",
          },
          {
            icon: Zap,
            title: "आपातकालीन परामर्श",
            desc: "तत्काल चिंताओं के लिए घंटों के भीतर स्वास्थ्य सेवा प्रदाताओं से जुड़ें।",
          },
        ],
      },
      how: {
        title: "यह कैसे काम करता है",
        steps: [
          "अपना सुरक्षित, निजी खाता बनाएं",
          "अपनी स्वास्थ्य प्रोफाइल पूरी करें",
          "जब आप अनुभव करते हैं तो लक्षणों को ट्रैक करें",
          "पैटर्न और अंतर्दृष्टि की खोज करें",
          "जब तैयार हों तो अपने स्वास्थ्य सेवा प्रदाता के साथ डेटा साझा करें",
        ],
      },
      trust: {
        title: "महिला-पहली सिद्धांतों पर निर्मित",
        points: [
          "कभी निदान नहीं करता—केवल समर्थन करता है",
          "आपका डेटा हमेशा निजी और एन्क्रिप्ट किया हुआ है",
          "महिलाओं द्वारा और महिलाओं के लिए डिजाइन किया गया",
          "कई भाषाओं में उपलब्ध",
          "कोई नैदानिक चिंता नहीं—केवल सहानुभूति",
        ],
      },
      cta: {
        primary: "अपनी यात्रा शुरू करें",
        secondary: "और जानें",
      },
      footer: "Aarohi © 2025. एक सहायक साथी, कभी चिकित्सा विकल्प नहीं।",
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-3">
          <AarohiLogo />
          <span className="text-xl font-bold text-primary">Aarohi</span>
        </Link>
        <div className="flex gap-8 items-center">
          <div className="hidden md:flex gap-8">
            <Link href="/about" className="text-foreground hover:text-primary transition-all duration-300 ease-out">
              {t.nav.about}
            </Link>
            <Link href="/modules" className="text-foreground hover:text-primary transition-all duration-300 ease-out">
              {t.nav.learn}
            </Link>
            <Link href="/faq" className="text-foreground hover:text-primary transition-all duration-300 ease-out">
              {t.nav.faq}
            </Link>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
            className="px-3 py-2 rounded-full bg-card text-foreground border border-border text-sm transition-all duration-300 ease-out"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
          {t.hero.headline}
        </h1>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-balance">{t.hero.subheading}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/signup" className="btn-primary">
            {t.cta.primary}
          </Link>
          <Link href="/modules" className="btn-secondary">
            {t.cta.secondary}
          </Link>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="aspect-video rounded-3xl overflow-hidden shadow-lg bg-card border border-border">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/WWO6AwU1gnk?si=dbxdJe59S-lkHHo_"
            title="Women's Health Education Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 bg-card rounded-3xl my-12 border border-border">
        <h2 className="text-3xl font-bold text-foreground mb-6 text-center">{t.problem.title}</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-center text-balance">{t.problem.desc}</p>
      </section>

      {/* What We Provide */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">{t.what.title}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {t.what.features.map((feature, i) => (
            <div key={i} className="card-soft">
              <h3 className="text-xl font-semibold text-primary mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 bg-card rounded-3xl border border-border">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-2">{t.newFeatures.title}</h2>
          <p className="text-lg text-muted-foreground">{t.newFeatures.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {t.newFeatures.items.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} className="flex gap-4 p-6 bg-background rounded-2xl">
                <Icon className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-8 text-center">
          <Link href="/future-scope" className="btn-primary">
            {language === "en" ? "See Our Roadmap" : "हमारा रोडमैप देखें"}
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-foreground mb-12 text-center">{t.how.title}</h2>
        <div className="flex flex-col gap-4">
          {t.how.steps.map((step, i) => (
            <div key={i} className="flex gap-4 items-start p-4 bg-card rounded-2xl border border-border">
              <div className="min-w-8 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                {i + 1}
              </div>
              <p className="text-lg text-foreground pt-0.5">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 bg-card rounded-3xl my-12 border border-border">
        <h2 className="text-3xl font-bold text-foreground mb-8 text-center">{t.trust.title}</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {t.trust.points.map((point, i) => (
            <div key={i} className="text-lg text-foreground flex items-start gap-3">
              <span className="text-primary text-2xl">✓</span>
              <span>{point}</span>
            </div>
          ))}
        </div>
        <div className="mt-10 p-6 bg-accent/10 rounded-2xl text-center text-sm text-muted-foreground border border-accent/30">
          <strong className="block mb-2">Important Medical Disclaimer</strong>
          <p>
            Aarohi is NOT a diagnostic tool. It does not replace professional medical advice, diagnosis, or treatment.
            Always consult with a qualified healthcare provider before making health decisions.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 text-center text-muted-foreground border-t border-border mt-12">
        <p>{t.footer}</p>
      </footer>
    </div>
  )
}
