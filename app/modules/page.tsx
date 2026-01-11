"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"

interface Module {
  id: string
  title: string
  icon: string
  color: string
  sections: Array<{ title: string; content: string }>
}

export default function ModulesPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [selectedModule, setSelectedModule] = useState<string | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const modules: Record<"en" | "hi", Module[]> = {
    en: [
      {
        id: "endometriosis",
        title: "Understanding Endometriosis",
        icon: "lotus",
        color: "from-secondary/10 to-secondary/5",
        sections: [
          {
            title: "What is Endometriosis?",
            content:
              "Endometriosis is a condition where tissue similar to the uterine lining grows outside the uterus. This can cause pain, especially during periods, and may affect fertility. It's a chronic condition that affects about 10% of women of reproductive age.",
          },
          {
            title: "Why is Diagnosis Delayed?",
            content:
              "On average, it takes 7-10 years to diagnose endometriosis. Symptoms are often dismissed, and the condition requires imaging and sometimes surgery to confirm. Your pain is valid, and seeking answers is important.",
          },
          {
            title: "Types of Endometriosis",
            content:
              "Endometriosis can present in different ways: peritoneal (on the abdominal lining), ovarian (in the ovaries), or deep infiltrating (into organs). Severity varies greatly between individuals.",
          },
          {
            title: "Common & Lesser-Known Symptoms",
            content:
              "Common: severe period pain, heavy bleeding, pain during intercourse. Lesser-known: fatigue, brain fog, bowel/bladder symptoms, back pain, and mood changes.",
          },
          {
            title: "When to Seek Medical Help",
            content:
              "If you experience severe menstrual pain that affects your daily life, heavy bleeding, infertility, or pain during intercourse, consult a gynecologist. Bring your symptom tracking data.",
          },
          {
            title: "Doctor Visit Checklist",
            content:
              "Document your pain patterns, bring symptom logs, mention family history, ask about imaging options (ultrasound, MRI), and discuss treatment preferences (medication, surgery, lifestyle).",
          },
        ],
      },
      {
        id: "pcos",
        title: "Understanding PCOS",
        icon: "cog",
        color: "from-accent/10 to-accent/5",
        sections: [
          {
            title: "What is PCOS?",
            content:
              "Polycystic Ovary Syndrome (PCOS) is a hormonal condition affecting reproductive-age women. It involves insulin resistance, hormonal imbalance, and ovarian cysts, but not all women with cysts have PCOS.",
          },
          {
            title: "Types of PCOS",
            content:
              "PCOS presents in different types: Insulin-Resistant (most common), Inflammatory, Post-Pill PCOS (after stopping birth control), and Adrenal PCOS (cortisol-related). Each may need different approaches.",
          },
          {
            title: "Common Symptoms",
            content:
              "Irregular periods, hirsutism (excess hair), acne, hair loss, weight gain, insulin resistance, fertility struggles, mood changes, and fatigue. Symptoms vary widely between individuals.",
          },
          {
            title: "Lifestyle & Management",
            content:
              "While not a cure, lifestyle changes can significantly help: anti-inflammatory diet, regular movement, stress management, adequate sleep, and targeted supplementation. Work with your healthcare team.",
          },
          {
            title: "Tests Doctors May Suggest",
            content:
              "Pelvic ultrasound (to see ovarian cysts), hormone tests (testosterone, LH/FSH ratio), fasting glucose and insulin tests, and metabolic markers. These help confirm diagnosis and guide treatment.",
          },
          {
            title: "PCOS & Fertility",
            content:
              "PCOS can affect ovulation and fertility, but many women with PCOS conceive. Options include lifestyle changes, medications like metformin or clomiphene, or assisted reproductive techniques.",
          },
        ],
      },
      {
        id: "pcod",
        title: "Understanding PCOD",
        icon: "cycle",
        color: "from-primary/10 to-primary/5",
        sections: [
          {
            title: "What is PCOD?",
            content:
              "Polycystic Ovarian Disease (PCOD) and PCOS are often used interchangeably, but PCOD typically refers to the presence of cysts on the ovaries without full PCOS diagnosis. It's more common in certain populations.",
          },
          {
            title: "PCOD vs PCOS: Key Differences",
            content:
              "PCOD focuses on the structural presence of cysts; PCOS involves a broader hormonal and metabolic disorder. A woman may have PCOD without PCOS, or have PCOS diagnosed based on hormonal patterns even without many visible cysts.",
          },
          {
            title: "Symptoms and Patterns",
            content:
              "Similar to PCOS: irregular periods, weight fluctuations, acne, fatigue, mood changes. The key difference is that PCOD may be asymptomatic for many women.",
          },
          {
            title: "Lifestyle Impact",
            content:
              "Diet, exercise, and stress management play crucial roles in managing PCOD. Regular physical activity, anti-inflammatory foods, and adequate sleep can help regulate hormones and reduce symptoms.",
          },
          {
            title: "Diagnosis and Testing",
            content:
              "Usually diagnosed through pelvic ultrasound showing multiple cysts and hormone tests. If hormonal markers are normal, it may be classified as PCOD rather than PCOS.",
          },
          {
            title: "Moving Forward",
            content:
              "Whether PCOD or PCOS, focus on what helps YOUR body. Track symptoms, work with your healthcare provider, and remember that many women manage these conditions successfully with the right support.",
          },
        ],
      },
      {
        id: "hormones",
        title: "Hormonal & Mood Health",
        icon: "dna",
        color: "from-secondary/10 to-primary/5",
        sections: [
          {
            title: "Understanding Hormones",
            content:
              "Hormones are chemical messengers that regulate your cycle, mood, energy, metabolism, and reproduction. Imbalances in estrogen, progesterone, testosterone, insulin, and cortisol can affect many aspects of your health.",
          },
          {
            title: "The Menstrual Cycle",
            content:
              "Your menstrual cycle has four phases: menstruation, follicular, ovulation, and luteal. Each phase has different hormone levels, which can affect your mood, energy, cravings, and physical symptoms.",
          },
          {
            title: "Hormonal Acne & Skin",
            content:
              "Hormonal fluctuations, especially around ovulation and menstruation, can trigger acne. Understand your cycle to anticipate breakouts and adjust skincare or treatments accordingly.",
          },
          {
            title: "Mood & Emotional Wellness",
            content:
              "Hormonal changes influence neurotransmitters like serotonin. Premenstrual mood changes are common. If they significantly impact your life, discuss with your healthcare provider about management options.",
          },
          {
            title: "Supporting Hormonal Balance",
            content:
              "Balanced nutrition, regular exercise, stress management, adequate sleep, and limiting endocrine disruptors can support hormonal health. Work with your healthcare team to find what works for you.",
          },
          {
            title: "When to Seek Help",
            content:
              "If hormonal imbalances significantly affect your quality of life—severe PMS, irregular cycles, infertility, or mood disorders—consult a gynecologist or endocrinologist for personalized evaluation and treatment.",
          },
        ],
      },
      {
        id: "lifestyle",
        title: "Lifestyle & Management",
        icon: "leaf",
        color: "from-accent/5 to-primary/5",
        sections: [
          {
            title: "Nutrition for Hormonal Balance",
            content:
              "Anti-inflammatory foods, adequate protein, healthy fats, and fiber support hormone health. Reduce refined sugars, processed foods, and excess caffeine. Individual needs vary—work with a nutritionist if needed.",
          },
          {
            title: "Movement & Exercise",
            content:
              "Regular movement helps manage symptoms, improve mood, and regulate hormones. Mix cardio, strength training, and gentle movement. Adapt intensity based on your cycle phase and how you're feeling.",
          },
          {
            title: "Sleep & Rest",
            content:
              "Quality sleep is crucial for hormonal health. Aim for 7-9 hours, maintain consistent sleep schedules, and create a calm bedtime routine. Sleep disruption can worsen symptoms.",
          },
          {
            title: "Stress Management",
            content:
              "Chronic stress elevates cortisol, affecting other hormones. Practice meditation, breathing exercises, yoga, journaling, or whatever helps you decompress. Prioritize activities that bring you joy.",
          },
          {
            title: "Mind-Body Practices",
            content:
              "Yoga, acupuncture, massage, and breathwork can reduce pain, anxiety, and stress while supporting your nervous system. These complement professional medical care.",
          },
          {
            title: "Building Your Support System",
            content:
              "Community, open communication with loved ones, professional counseling, and connecting with others on similar journeys can reduce isolation and provide practical and emotional support.",
          },
        ],
      },
    ],
    hi: [
      {
        id: "endometriosis",
        title: "एंडोमेट्रियोसिस को समझना",
        icon: "lotus",
        color: "from-secondary/10 to-secondary/5",
        sections: [
          {
            title: "एंडोमेट्रियोसिस क्या है?",
            content:
              "एंडोमेट्रियोसिस एक ऐसी स्थिति है जहां गर्भाशय की परत के समान ऊतक गर्भाशय के बाहर बढ़ते हैं। यह दर्द का कारण बन सकता है, विशेषकर मासिक धर्म के दौरान, और प्रजनन क्षमता को प्रभावित कर सकता है।",
          },
          {
            title: "निदान में देरी क्यों होती है?",
            content:
              "औसतन, एंडोमेट्रियोसिस का निदान करने में 7-10 साल लगते हैं। लक्षणों को अक्सर नजरअंदाज किया जाता है। आपकी पीड़ा वैध है।",
          },
          {
            title: "एंडोमेट्रियोसिस के प्रकार",
            content:
              "पेरिटोनियल (पेट की परत पर), डिम्बग्रंथि (अंडाशय में), या गहराई से घुसपैठ करने वाला। गंभीरता व्यक्तियों के बीच बहुत भिन्न होती है।",
          },
          {
            title: "सामान्य लक्षण",
            content: "गंभीर मासिक धर्म का दर्द, भारी रक्तस्राव, संभोग के दौरान दर्द। कम ज्ञात: थकान, मस्तिष्क कोहरा, पीठ दर्द।",
          },
          {
            title: "चिकित्सा सहायता कब लें",
            content: "गंभीर मासिक धर्म दर्द, भारी रक्तस्राव, या संभोग के दौरान दर्द होने पर स्त्री रोग विशेषज्ञ से सलाह लें।",
          },
          {
            title: "डॉक्टर के दौरे की तैयारी",
            content: "अपने दर्द के पैटर्न को दस्तावेज़ करें, लक्षण लॉग लाएं, पारिवारिक इतिहास बताएं, और उपचार विकल्पों के बारे में पूछें।",
          },
        ],
      },
      {
        id: "pcos",
        title: "पीसीओएस को समझना",
        icon: "cog",
        color: "from-accent/10 to-accent/5",
        sections: [
          {
            title: "पीसीओएस क्या है?",
            content:
              "पोलीसिस्टीक अवरी का सिंड्रोम (पीसीओएस) उत्पादन आयु की महिलाओं पर प्रभावित करने वाली हार्मोनल स्थिति है। यह इनसुलिन प्रतिरोधिति, हार्मोनल असंतुलन और अंडाशय के किस्यानों को शामिल करता है, लेकिन सभी किस्यानों के साथ नहीं होता।",
          },
          {
            title: "पीसीओएस के प्रकार",
            content:
              "पीसीओएस के विभिन्न प्रकार: इनसुलिन प्रतिरोधित (सबसे आम), इन्फ्लॉमेटरी, पोस्ट पिल पीसीओएस (जब जनन बंद करना बंद होता है), और अड्रेनल पीसीओएस (कोर्टिसोल संबंधित)। इनमें से प्रत्येक को अलग-अलग आक्रियाएं चाहिए।",
          },
          {
            title: "सामान्य लक्षण",
            content:
              "विषमाकालीन धर्म, अतिरिक्त बाल, अंडाशय के किस्यानों के बाहर अतिरिक्त बाल, भारी रक्तस्राव, इनसुलिन प्रतिरोधिति, अन्य प्रकार के लक्षण। लक्षणों के बीच बहुत भिन्नता होती है।",
          },
          {
            title: "जीवनशैली और प्रबंधन",
            content:
              "यह एक उपचार नहीं है, लेकिन जीवनशैली परिवर्तन बहुत ही मदद कर सकता है: अन्तिरक्षात्मक आहार, नियमित चलता रहें, स्ट्रेस प्रबंधन, यादृच्छिक सपना, और नियमित सपना। अपने स्वास्थ्य संस्थान के साथ कार्य करें।",
          },
          {
            title: "वैध के द्वारा सुझाव दिए जाने वाले परीक्षण",
            content:
              "पेट की परत पर पिचला रोशनी (अंडाशय के किस्यानों को देखने के लिए), हार्मोन परीक्षण (तेस्टोस्टरोन, एलएच/एफएस अनुपात), वायसिंग ग्लूकोज और इनसुलिन परीक्षण, और मेटाबोलिक मार्कर। यह निदान पुष्टि करने और उपचार का निर्देशन देने में मदद करता है।",
          },
          {
            title: "पीसीओएस और प्रजनन",
            content:
              "पीसीओएस अवरी और प्रजनन को प्रभावित कर सकता है, लेकिन बहुत से पीसीओएस की महिलाओं को बचाव हो सकता है। विकल्पें शामिल हैं: जीवनशैली परिवर्तन, मेटफॉर्मिन या क्लोमिफेन की दवाओं, या सहायक प्रजनन तकनीक।",
          },
        ],
      },
      {
        id: "pcod",
        title: "पीसीओडी को समझना",
        icon: "cycle",
        color: "from-primary/10 to-primary/5",
        sections: [
          {
            title: "पीसीओडी क्या है?",
            content:
              "पोलीसिस्टीक अवरी का रोग (पीसीओडी) और पीसीओएस अक्सर विकल्प हैं, लेकिन पीसीओडी अंडाशय पर किस्यानों की विनिर्माण की स्थिति को फोकस करता है जिसे पीसीओएस की पूरी स्थिति के बिना। यह कुछ प्रकार के जनजातियों में अधिक सामान्य है।",
          },
          {
            title: "पीसीओडी और पीसीओएस: मुख्य अंतर",
            content:
              "पीसीओडी किस्यानों की संरचनात्मक विनिर्माण पर फोकस करता है; पीसीओएस एक व्यापक हार्मोनल और मेटाबोलिक रोग को शामिल करता है। एक महिला पीसीओडी के साथ ही पीसीओएस की जानकारी प्राप्त कर सकती है या पीसीओएस की जानकारी प्राप्त कर सकती है जबकि विकल्प रूप से अतिरिक्त किस्यानों के बाहर हो सकता है।",
          },
          {
            title: "लक्षण और पैटर्न",
            content:
              "पीसीओएस के समान: विषमाकालीन धर्म, वजन विचलन, अंडाशय के किस्यानों के बाहर अतिरिक्त बाल, भारी रक्तस्राव, इनसुलिन प्रतिरोधिति, अन्य प्रकार के लक्षण। पीसीओडी का मुख्य अंतर यह है कि बहुत से महिलाओं के लिए पीसीओडी अनास्मारक हो सकता है।",
          },
          {
            title: "जीवनशैली का प्रभाव",
            content:
              "आहार, चलता रहें, और स्ट्रेस प्रबंधन पोलीसिस्टीक अवरी को प्रबंधन करने में महत्वपूर्ण भूमिका निभाते हैं। नियमित शारीरिक अभ्यास, अन्तिरक्षात्मक आहार, और यादृच्छिक सपना अंडाशय के किस्यानों को नियंत्रित कर सकता है और लक्षणों को कम कर सकता है।",
          },
          {
            title: "निदान और परीक्षण",
            content:
              "आमतौर पर पेट की परत पर पिचला रोशनी द्वारा और हार्मोन परीक्षण द्वारा निदान किया जाता है। अगर हार्मोन अंक नियमित होते हैं, तो यह पीसीओडी के रूप में वर्गीकृत किया जा सकता है जिसे पीसीओएस के रूप में वर्गीकृत नहीं किया जा सकता है।",
          },
          {
            title: "आगे बढ़ना",
            content:
              "पीसीओडी या पीसीओएस के लिए भी, जो आपके शरीर को बेहतर बनाता है वह ध्यान दें। लक्षणों को ट्रैक करें, अपने स्वास्थ्य संस्थान के साथ कार्य करें, और याद रखें कि बहुत से महिलाओं नियमित समर्थन के साथ ये स्थितियों को सफलतापूर्ण रूप से प्रबंधित कर सकती हैं।",
          },
        ],
      },
      {
        id: "hormones",
        title: "हार्मोनल और मोड़ स्वास्थ्य",
        icon: "dna",
        color: "from-secondary/10 to-primary/5",
        sections: [
          {
            title: "हार्मोनल को समझना",
            content:
              "हार्मोनल अंशुदार आपके धर्म, मोड़, ऊर्जा, मेटाबोलिक और प्रजनन को नियंत्रित करने के लिए हैं। एस्ट्रोजेन, प्रोजेस्टरोन, टेस्टोस्टरोन, इनसुलिन, और कोर्टिसोल के अन्तर्गत असंतुलन आपके स्वास्थ्य के कई पहलुओं पर प्रभाव डाल सकता है।",
          },
          {
            title: "मासिक धर्म",
            content:
              "आपका मासिक धर्म चार अवसरों के साथ है: धर्म, फॉलिकुलर, अवरी, और लुटीयल। प्रत्येक अवसर के अंतर्गत विभिन्न हार्मोन अंक होते हैं, जो आपके मोड़, ऊर्जा, चाहे, और शारीरिक लक्षणों पर प्रभाव डाल सकते हैं।",
          },
          {
            title: "हार्मोनल अंकों के कारण अंडाशय के किस्यानों का दर्द",
            content:
              "अवरी और मासिक धर्म के दौरान अवरी अंकों के कारण अंडाशय के किस्यानों का दर्द हो सकता है। अपने धर्म को समझें और अंडाशय के किस्यानों को अनुमान लगाएं। अपने आहार या उपचार को अनुकूल रूप से रूपांतरित करें।",
          },
          {
            title: "मोड़ और संस्थानीय स्वास्थ्य",
            content:
              "हार्मोन अंकों के परिवर्तन नेरविशेष संचारकों जैसे सर्टोनिन को प्रभावित कर सकते हैं। प्रमासिक मोड़ परिवर्तन सामान्य हैं। अगर ये आपके जीवन की कुल्लुद को प्रभावित करते हैं, तो अपने स्वास्थ्य संस्थान के साथ बातचीत करें।",
          },
          {
            title: "हार्मोनल संतुलन को समर्थन करने के लिए जीवनशैली",
            content:
              "नियमित समर्थन आपके स्वास्थ्य को समर्थन कर सकता है: अन्तिरक्षात्मक आहार, नियमित चलता रहें, स्ट्रेस प्रबंधन, यादृच्छिक सपना, और नियमित सपना। अपने स्वास्थ्य संस्थान के साथ कार्य करें।",
          },
          {
            title: "हार्मोनल अंकों के कारण दर्द देखना और सहायता लेना",
            content:
              "अगर हार्मोन अंकों के कारण आपका जीवन की कुल्लुद को प्रभावित करता है—सुरक्षित प्रमासिक धर्म, विषमाकालीन धर्म, अवरी या मोड़ परिवर्तन—तो एक स्त्री रोग विशेषज्ञ या अंड्रोलोजी से सलाह लें।",
          },
        ],
      },
      {
        id: "lifestyle",
        title: "जीवनशैली और प्रबंधन",
        icon: "leaf",
        color: "from-accent/5 to-primary/5",
        sections: [
          {
            title: "हार्मोनल संतुलन के लिए आहार",
            content:
              "अन्तिरक्षात्मक आहार, यादृच्छिक प्रोटीन, स्वास्थ्य के गhee, और फाइबर हार्मोन स्वास्थ्य को समर्थन करता है। विशिष्ट साक्षरण को कम करें, प्रक्रियात्मक आहार को कम करें, और अतिरिक्त कॉफीनिन को कम करें। व्यक्तिगत आवश्यकताएं भिन्न होती हैं—अगर आवश्यक हो तो एक नायक के साथ कार्य करें।",
          },
          {
            title: "चलता रहें और अभ्यास",
            content:
              "नियमित चलता रहें समस्याओं को प्रबंधन करने में मदद करता है, मोड़ को बढ़ावा देता है, और हार्मोनों को नियंत्रित करता है। कार्डियो, स्ट्रेनथ ट्रेनिंग, और धीरे-धीरे चलता रहें। आपके धर्म के फेस के आधार पर और आपके अनुभव के आधार पर तनाव को कम करें।",
          },
          {
            title: "सपना और शांति",
            content:
              "सुरक्षित सपना हार्मोन स्वास्थ्य के लिए आवश्यक है। 7-9 घंटे का सपना लें, संस्थित सपना तारिके बनाएं, और एक शांत सपना का रोशनी का समय बनाएं। सपना की विभागीकरण लक्षणों को अधिक बुझावा कर सकता है।",
          },
          {
            title: "स्ट्रेस प्रबंधन",
            content:
              "चालू स्ट्रेस कोर्टिसोल को बढ़ावा देता है, और अन्य हार्मोनों पर प्रभाव डाल सकता है। योग, अंतरालोक अभ्यास, योग, या जो आपको अनुमान लगाता है। जो आपको खुशी देता है।",
          },
          {
            title: "मन-शरीर प्रयोग",
            content:
              "योग, अक्चुपुंच, मासेज, और अंतरालोक अभ्यास हार्मोनल अंकों के कारण दर्द, अंतरालोक और शांति को कम कर सकता है और नेव्रोसिस्टम को समर्थन कर सकता है। यह पेशेवर चिकित्सा सलाह के साथ जुड़ा रहता है।",
          },
          {
            title: "अपने समर्थन प्रणाली का निर्माण",
            content:
              "समुदाय, प्यारदायक बातचीत अपने प्यारदायकों के साथ, पेशेवर सलाह देने के लिए, और अन्य महिलाओं के साथ जुड़ा रहें जो अनुभवों की एक समान यात्रा कर रहे हैं। इसका अधिक संगीत कम कर सकता है और सामान्य और इमोटिशनल समर्थन प्रदान कर सकता है।",
          },
        ],
      },
    ],
  }

  const t = modules[language]
  const selectedModuleData = t.find((m) => m.id === selectedModule)

  if (!user) return null

  const content = {
    en: {
      title: "Learning Modules",
      subtitle: "Deep dive into understanding endometriosis, PCOS, PCOD, and hormonal health",
      back: "← Back to Modules",
    },
    hi: {
      title: "शिक्षा मॉड्यूल",
      subtitle: "एंडोमेट्रियोसिस, पीसीओएस, पीसीओडी और हार्मोनल स्वास्थ्य को समझने में गहरी जानकारी",
      back: "← मॉड्यूल पर वापस जाएं",
    },
  }

  const txt = content[language]

  if (selectedModuleData) {
    return (
      <div className="min-h-screen bg-background pb-20 lg:pb-0">
        <AppHeader language={language} onLanguageChange={setLanguage} />

        <main className="max-w-4xl mx-auto px-6 py-8">
          <button
            onClick={() => setSelectedModule(null)}
            className="text-primary hover:text-primary/80 transition-all duration-300 ease-out font-medium mb-8"
          >
            {txt.back}
          </button>

          <div className={`bg-gradient-to-r ${selectedModuleData.color} p-8 rounded-3xl mb-8`}>
            <h1 className="text-4xl font-bold text-foreground mb-2">{selectedModuleData.title}</h1>
          </div>

          <div className="space-y-8">
            {selectedModuleData.sections.map((section, idx) => (
              <div key={idx} className="card-soft">
                <h2 className="text-2xl font-bold text-foreground mb-4">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-accent/10 rounded-2xl border border-accent/30 text-muted-foreground">
            <strong className="block mb-2">{language === "en" ? "Important Reminder" : "महत्वपूर्ण अनुस्मारक"}</strong>
            {language === "en"
              ? "This educational content is for informational purposes only and does not replace professional medical advice. Always consult with a qualified healthcare provider."
              : "यह शैक्षणिक सामग्री केवल सूचनात्मक उद्देश्यों के लिए है और पेशेवर चिकित्सा सलाह की जगह नहीं लेती है।"}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <section className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">{txt.title}</h1>
          <p className="text-lg text-muted-foreground">{txt.subtitle}</p>
        </section>

        <div className="grid md:grid-cols-2 gap-6">
          {t.map((module) => (
            <button
              key={module.id}
              onClick={() => setSelectedModule(module.id)}
              className={`card-soft text-left group h-full bg-gradient-to-br ${module.color} p-6`}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-all duration-300 ease-out">
                {module.icon}
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-all duration-300 ease-out">
                {module.title}
              </h2>
              <p className="text-muted-foreground">
                {language === "en" ? "Explore comprehensive" : "व्यापक जानकारी देखें"}
              </p>
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
