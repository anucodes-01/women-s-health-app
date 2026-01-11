"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import { Heart } from "lucide-react"

interface Message {
  id: string
  username: string
  text: string
  timestamp: string
  isUserMessage: boolean
  reactions: number
}

export default function CommunityPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [showGuidelines, setShowGuidelines] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // CHANGE: Initialize with sample chat data and set up localStorage persistence
  useEffect(() => {
    const savedMessages = localStorage.getItem("communityMessages")
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    } else {
      const sampleMessages: Message[] = [
        {
          id: "1",
          username: "Community Member",
          text: "Has anyone experienced severe cramps before their period? Looking for tips to cope.",
          timestamp: "2 hours ago",
          isUserMessage: false,
          reactions: 5,
        },
        {
          id: "2",
          username: "Aarohi Member",
          text: "Tracking my symptoms has helped me understand my cycle better. The patterns are becoming clearer now.",
          timestamp: "1 hour ago",
          isUserMessage: false,
          reactions: 8,
        },
        {
          id: "3",
          username: "User 124",
          text: "You're not alone. It took me time to feel heard too. Sharing experiences here helps validate our feelings.",
          timestamp: "45 minutes ago",
          isUserMessage: false,
          reactions: 12,
        },
      ]
      setMessages(sampleMessages)
      localStorage.setItem("communityMessages", JSON.stringify(sampleMessages))
    }
  }, [])

  // CHANGE: Auto-scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const content = {
    en: {
      title: "Aarohi Community",
      subtitle: "A safe space to share, listen, and support one another.",
      disclaimer:
        "This is a peer support space. Information shared here is based on personal experiences and does not replace professional medical advice.",
      prompt: "Today's prompt: What helps you on difficult days?",
      inputPlaceholder: "Share your experience or thoughts…",
      sendButton: "Send",
      guidelines: "Community Guidelines",
      guidelinesContent: [
        "Be respectful and kind to all community members",
        "No medical diagnosis or treatment advice",
        "No harmful or triggering content",
        "Report inappropriate messages to moderators",
        "This space is for support, not a replacement for doctors",
      ],
      moderationWarning: "Please avoid sharing medical advice. This space is for support only.",
      emptyInput: "Please enter a message before sending",
    },
    hi: {
      title: "Aarohi समुदाय",
      subtitle: "एक सुरक्षित स्थान जहाँ आप साझा करें, सुनें और एक दूसरे का समर्थन करें।",
      disclaimer:
        "यह एक सहकर्मी समर्थन स्थान है। यहाँ साझा की गई जानकारी व्यक्तिगत अनुभवों पर आधारित है और पेशेवर चिकित्सा सलाह की जगह नहीं ले सकती।",
      prompt: "आज का विषय: कठिन दिनों में आपकी क्या मदद करती है?",
      inputPlaceholder: "अपना अनुभव या विचार साझा करें…",
      sendButton: "भेजें",
      guidelines: "समुदाय दिशानिर्देश",
      guidelinesContent: [
        "सभी सदस्यों के प्रति सम्मानपूर्ण और दयालु रहें",
        "चिकित्सा निदान या उपचार की सलाह न दें",
        "कोई हानिकारक या परेशान करने वाली सामग्री न रखें",
        "अनुचित संदेशों की मध्यस्थों को रिपोर्ट करें",
        "यह स्थान समर्थन के लिए है, डॉक्टरों की जगह नहीं",
      ],
      moderationWarning: "कृपया चिकित्सा सलाह साझा करने से बचें। यह स्थान केवल समर्थन के लिए है।",
      emptyInput: "कृपया भेजने से पहले एक संदेश दर्ज करें",
    },
  }

  const t = content[language]

  // CHANGE: Add message moderation logic to block harmful terms
  const checkModeration = (text: string): boolean => {
    const bannedTerms = ["cure", "guaranteed treatment", "stop medication"]
    const lowerText = text.toLowerCase()
    return bannedTerms.some((term) => lowerText.includes(term))
  }

  // CHANGE: Generate anonymous username for new messages
  const generateAnonymousName = (): string => {
    const names = ["Community Member", "Aarohi Member", "User"]
    const randomName = names[Math.floor(Math.random() * names.length)]
    if (randomName === "User") {
      return `User ${Math.floor(Math.random() * 1000)}`
    }
    return randomName
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) {
      alert(t.emptyInput)
      return
    }

    if (checkModeration(inputValue)) {
      alert(t.moderationWarning)
      return
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      username: generateAnonymousName(),
      text: inputValue,
      timestamp: "just now",
      isUserMessage: true,
      reactions: 0,
    }

    const updatedMessages = [...messages, newMessage]
    setMessages(updatedMessages)
    localStorage.setItem("communityMessages", JSON.stringify(updatedMessages))
    setInputValue("")
  }

  // CHANGE: Handle adding support reactions to messages
  const handleReaction = (messageId: string) => {
    const updatedMessages = messages.map((msg) =>
      msg.id === messageId ? { ...msg, reactions: msg.reactions + 1 } : msg,
    )
    setMessages(updatedMessages)
    localStorage.setItem("communityMessages", JSON.stringify(updatedMessages))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">{t.title}</h1>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        {/* Disclaimer Banner */}
        <div className="card-soft mb-6 border-l-4 border-primary bg-opacity-90">
          <p className="text-foreground font-medium">{t.disclaimer}</p>
        </div>

        {/* Daily Prompt */}
        <div className="card-soft mb-6 bg-primary/10">
          <p className="text-foreground text-sm">{t.prompt}</p>
        </div>

        {/* Guidelines Collapsible */}
        <div className="mb-6">
          <button
            onClick={() => setShowGuidelines(!showGuidelines)}
            className="w-full card-soft text-left font-bold text-foreground hover:shadow-lg transition-all duration-300"
          >
            <div className="flex justify-between items-center">
              <span>{t.guidelines}</span>
              <span className={`transition-transform duration-300 ${showGuidelines ? "rotate-180" : ""}`}>▼</span>
            </div>
          </button>
          {showGuidelines && (
            <div className="mt-3 card-soft bg-secondary/5">
              <ul className="space-y-2">
                {t.guidelinesContent.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-foreground">
                    <span className="font-bold text-primary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Messages Container */}
        <div className="card-soft bg-white/50 mb-6 h-96 overflow-y-auto flex flex-col space-y-4 p-6">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.isUserMessage ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs rounded-2xl px-4 py-3 ${
                  message.isUserMessage ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                }`}
              >
                {!message.isUserMessage && <p className="text-xs font-semibold opacity-75 mb-1">{message.username}</p>}
                <p className="text-sm">{message.text}</p>
                <div className="flex items-center justify-between gap-2 mt-2">
                  <p className="text-xs opacity-70">{message.timestamp}</p>
                  <button
                    onClick={() => handleReaction(message.id)}
                    className="flex items-center gap-1 text-xs hover:opacity-100 opacity-60 transition-opacity"
                  >
                    <Heart size={14} fill="currentColor" />
                    {message.reactions > 0 && <span>{message.reactions}</span>}
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Section */}
        <div className="card-soft flex gap-3">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={t.inputPlaceholder}
            className="flex-1 bg-input border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            rows={3}
          />
          <button onClick={handleSendMessage} className="btn-primary self-end">
            {t.sendButton}
          </button>
        </div>
      </main>
    </div>
  )
}
