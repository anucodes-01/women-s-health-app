"use client"

import { useState } from "react"
import { AarohiLogo } from "@/components/aarohi-logo"
import { X } from "lucide-react"

type Message = {
  id: string
  type: "bot" | "user"
  text: string
  isFollowUp?: boolean
  options?: { text: string; key: string }[]
}

const chatbotQuestions = {
  q1: {
    question: "Why is my period pain so severe?",
    answer:
      "Period pain can feel severe for several reasons. Hormonal imbalances, inflammation, or conditions like endometriosis can amplify pain signals. Some people naturally experience stronger uterine contractions. Tracking your pain patterns over time can help identify what triggers your intensity and when to seek support.",
    followUp: "Does this pain stop you from doing daily activities?",
    options: [
      { text: "Yes, it significantly affects my daily life", key: "q1_yes" },
      { text: "No, I manage it with adjustments", key: "q1_no" },
    ],
  },
  q1_yes: {
    answer:
      "That's important information. Severe pain that limits your activities is worth discussing with a gynecologist. Consider keeping a detailed pain diary—noting intensity (1-10), duration, and how it affects you. This helps your doctor understand your experience better and explore whether conditions like endometriosis or adenomyosis might be involved.",
  },
  q1_no: {
    answer:
      "It's great that you've found ways to manage. Continue tracking your patterns to see if there are specific triggers or activities that help ease the pain. Lifestyle changes, movement, heat therapy, and dietary adjustments can make a real difference for many people.",
  },
  q2: {
    question: "How are PCOS and PCOD different?",
    answer:
      "PCOS (Polycystic Ovary Syndrome) and PCOD (Polycystic Ovary Disease) are often used interchangeably, though some regions prefer one term over the other. Both involve multiple small cysts on the ovaries and similar symptoms: irregular cycles, hormonal imbalance, and difficulty conceiving. The key difference is in severity and how the condition affects fertility and metabolic health.",
    followUp: "Are you experiencing irregular periods or hormonal symptoms?",
    options: [
      { text: "Yes, I have irregular cycles", key: "q2_yes" },
      { text: "No, but I'm concerned about hormones", key: "q2_no" },
    ],
  },
  q2_yes: {
    answer:
      "Tracking cycle irregularities is very helpful. Our cycle tracking feature lets you log your periods, symptoms, and patterns over months to identify trends. This data is valuable for your gynecologist when discussing management options like lifestyle changes, medication, or fertility planning.",
  },
  q2_no: {
    answer:
      "Hormonal health affects energy, mood, skin, and weight. If you suspect imbalance, tracking symptoms—mood, energy, skin changes—can help you and your doctor identify patterns and explore whether conditions like PCOS or thyroid issues might be involved.",
  },
  q3: {
    question: "When should I see a gynecologist?",
    answer:
      "See a gynecologist if you experience: severe or prolonged pain, significantly irregular periods, abnormal bleeding, difficulty conceiving, persistent hormonal symptoms, or if something feels off with your body. Regular check-ups (at least annually) are also important for preventive health. Trust your intuition—if something concerns you, it's worth professional evaluation.",
    followUp: "Do you currently have a healthcare provider you trust?",
    options: [
      { text: "Yes, I'm established with a provider", key: "q3_yes" },
      { text: "No, I'm looking for support", key: "q3_no" },
    ],
  },
  q3_yes: {
    answer:
      "Excellent. Consider sharing your Aarohi tracking data with them—it provides a comprehensive view of your symptoms and patterns. Many gynecologists find patient-generated health data invaluable for understanding your experience and making informed decisions.",
  },
  q3_no: {
    answer:
      "Finding a compassionate healthcare provider is important. Look for gynecologists who listen, take time with you, and validate your concerns. Our Gynecologist Finder feature (in the app's resources section) can help you locate providers in your area. Don't hesitate to get a second opinion if needed.",
  },
  q4: {
    question: "Can hormonal imbalance affect mood?",
    answer:
      "Absolutely. Your hormones directly influence neurotransmitters like serotonin and dopamine, which regulate mood. Estrogen and progesterone fluctuations throughout your cycle naturally affect emotional well-being. If you experience significant mood swings, depression, or anxiety, especially around certain cycle phases, this might indicate hormonal imbalance worth exploring with your provider.",
    followUp: "Do you notice your mood changes at specific times in your cycle?",
    options: [
      { text: "Yes, I see a pattern", key: "q4_yes" },
      { text: "It seems random or constant", key: "q4_no" },
    ],
  },
  q4_yes: {
    answer:
      "That pattern awareness is powerful. Track your mood alongside your cycle phase in Aarohi to visualize the correlation. Sharing this data with your healthcare provider can help them understand if hormonal regulation might improve your mental health. Sometimes targeted interventions make a real difference.",
  },
  q4_no: {
    answer:
      "Constant mood changes might suggest multiple factors—hormonal, nutritional, lifestyle stress, or mental health considerations. Start tracking mood daily alongside other factors. This holistic view helps you identify whether patterns emerge and informs conversations with both your gynecologist and mental health provider.",
  },
  q5: {
    question: "How can I manage symptoms day-to-day?",
    answer:
      "Daily symptom management includes: heat therapy for pain, gentle movement like yoga or walking, anti-inflammatory diet (reduced sugar and processed foods), stress management, adequate sleep, and hydration. Tracking what helps YOU specifically is key—everyone's body responds differently. Our Resources section has specific guidance on nutrition, movement, and lifestyle.",
    followUp: "What symptoms challenge you the most day-to-day?",
    options: [
      { text: "Pain and discomfort", key: "q5_pain" },
      { text: "Fatigue and low energy", key: "q5_fatigue" },
      { text: "Mood and emotional balance", key: "q5_mood" },
    ],
  },
  q5_pain: {
    answer:
      "For pain: try heat pads, gentle stretching, anti-inflammatory foods (ginger, turmeric), stay hydrated, and avoid heavy exercising during high-pain days. Track which interventions work best for you over time. If pain is severe, don't delay consulting your gynecologist.",
  },
  q5_fatigue: {
    answer:
      "Fatigue often correlates with cycle phases and iron/nutrient levels. Ensure adequate sleep, consider iron-rich foods, gentle movement, and B vitamins. Tracking fatigue levels alongside your cycle and nutrition can reveal patterns. Persistent fatigue warrants a check with your doctor.",
  },
  q5_mood: {
    answer:
      "Mood support: prioritize sleep, movement (even 10 minutes of walking helps), stress-relief practices like breathing exercises, social connection, and mindful eating. Our Resources section has specific mental health guidance and breathing techniques designed for cycle-aware wellness.",
  },
}

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [userInput, setUserInput] = useState("")
  const [currentPhase, setCurrentPhase] = useState<string>("start")

  const handleStartConversation = (questionKey: string) => {
    const q = chatbotQuestions[questionKey as keyof typeof chatbotQuestions]
    setMessages([
      {
        id: "1",
        type: "bot",
        text: q.question,
      },
      {
        id: "2",
        type: "bot",
        text: q.answer,
      },
    ])
    setCurrentPhase(questionKey)
    if (q.followUp) {
      setMessages((prev) => [
        ...prev,
        {
          id: "3",
          type: "bot",
          text: q.followUp,
          isFollowUp: true,
          options: q.options,
        },
      ])
    }
  }

  const handleOptionSelect = (optionKey: string) => {
    const answerData = chatbotQuestions[optionKey as keyof typeof chatbotQuestions]
    if (answerData) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "user",
          text: optionKey,
        },
        {
          id: (Date.now() + 1).toString(),
          type: "bot",
          text: answerData.answer,
        },
      ])
    }
  }

  const handleSendMessage = () => {
    if (!userInput.trim()) return

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        type: "user",
        text: userInput,
      },
      {
        id: (Date.now() + 1).toString(),
        type: "bot",
        text: "Thank you for your question. For personalized medical advice, please consult with your healthcare provider. This assistant provides general information about symptoms, conditions, and wellness practices.",
      },
    ])
    setUserInput("")
  }

  const handleReset = () => {
    setMessages([])
    setCurrentPhase("start")
    setUserInput("")
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-accent shadow-lg hover:shadow-xl transition-all duration-300 ease-out animate-pulse"
        aria-label="Open chat assistant"
      >
        <AarohiLogo />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col w-96 h-[500px] bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground">
        <div className="flex items-center gap-2">
          <AarohiLogo />
          <span className="font-semibold">Aarohi Assistant</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 hover:bg-primary-foreground/20 rounded-full transition-all duration-300 ease-out"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <div className="space-y-3 h-full flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground mb-4">How can I help you today? Choose a question:</p>
              <div className="space-y-2">
                {[
                  ["q1", "Why is my period pain so severe?"],
                  ["q2", "How are PCOS and PCOD different?"],
                  ["q3", "When should I see a gynecologist?"],
                  ["q4", "Can hormonal imbalance affect mood?"],
                  ["q5", "How can I manage symptoms day-to-day?"],
                ].map(([key, question]) => (
                  <button
                    key={key}
                    onClick={() => handleStartConversation(key)}
                    className="w-full text-left p-3 bg-muted rounded-xl hover:bg-primary/10 transition-all duration-300 ease-out text-sm text-foreground"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground italic">This assistant provides information, not diagnosis.</p>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                    msg.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  {msg.text}
                  {msg.options && (
                    <div className="mt-3 space-y-2">
                      {msg.options.map((opt) => (
                        <button
                          key={opt.key}
                          onClick={() => handleOptionSelect(opt.key)}
                          className="block w-full text-left p-2 bg-card rounded-lg hover:bg-primary/20 transition-all duration-300 ease-out text-xs font-medium"
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      <div className="px-3 py-2 border-t border-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Type your question here…"
            className="flex-1 px-3 py-2 bg-muted rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            onClick={handleSendMessage}
            className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-all duration-300 ease-out"
          >
            Send
          </button>
        </div>
        <p className="text-xs text-muted-foreground italic mt-2">This assistant provides information, not diagnosis.</p>
      </div>

      {/* Footer */}
      {messages.length > 0 && (
        <div className="p-3 border-t border-border flex gap-2">
          <button
            onClick={handleReset}
            className="flex-1 px-3 py-2 bg-muted rounded-lg text-sm font-medium text-foreground hover:bg-muted/80 transition-all duration-300 ease-out"
          >
            New Conversation
          </button>
        </div>
      )}
    </div>
  )
}
