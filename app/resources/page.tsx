"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"

interface ResourceSection {
  title: string
  description?: string
  content: string[]
}

export default function ResourcesPage() {
  const router = useRouter()
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
  }, [router])

  const resources = {
    en: {
      title: "Resources & Support",
      subtitle: "Knowledge and tools to support your health journey",
      disclaimer:
        "These resources are designed to help you understand and support your body. They are not a substitute for professional medical care.",
      sections: {
        medical: {
          title: "Medical Guidance",
          subsections: [
            {
              heading: "When to See a Gynecologist",
              items: [
                "Period pain that:",
                "  • Disrupts daily activities, work, or sleep",
                "  • Requires frequent pain medication",
                "  • Worsens over time instead of improving",
                "",
                "Irregular menstrual cycles:",
                "  • Frequently skipped periods",
                "  • Cycles shorter than 21 days or longer than 35 days",
                "",
                "Heavy or prolonged bleeding:",
                "  • Bleeding lasting more than 7 days",
                "  • Passing large clots frequently",
                "  • Needing to change pads/tampons every 1–2 hours",
                "",
                "Pain outside menstruation:",
                "  • Persistent pelvic pain",
                "  • Pain during bowel movements or urination",
                "  • Pain during or after intercourse",
                "",
                "Hormonal symptoms:",
                "  • Sudden weight changes",
                "  • Excess facial or body hair",
                "  • Hair thinning on the scalp",
                "  • Severe or persistent acne",
                "",
                "Emotional and mental health signs:",
                "  • Ongoing anxiety or low mood linked to cycles",
                "  • Feeling emotionally drained due to symptoms",
                "",
                "Seeking medical support is a proactive step toward understanding your health.",
              ],
            },
            {
              heading: "Preparing for Doctor Appointments",
              items: [
                "Track these details:",
                "  • Cycle length and regularity",
                "  • Pain location, timing, and intensity",
                "  • Mood changes across the cycle",
                "  • Symptoms that repeat monthly",
                "",
                "How to describe your symptoms:",
                "  • When the pain starts",
                "  • Where it occurs",
                "  • How intense it feels (use a 1-10 scale)",
                "  • What makes it better or worse",
                "",
                "Questions to ask your doctor:",
                "  • What conditions could explain these symptoms?",
                "  • What tests may help clarify what's happening?",
                "  • Are lifestyle changes helpful alongside treatment?",
                "",
                "Pro Tip: Use Aarohi's symptom reports to help organize this information for your healthcare provider.",
              ],
            },
            {
              heading: "Understanding Medical Tests",
              items: [
                "For Endometriosis:",
                "  • Pelvic ultrasound: May detect endometrial cysts but doesn't rule out endometriosis",
                "  • MRI scans: Used in certain cases for detailed imaging",
                "  • Laparoscopy: A surgical procedure that directly visualizes the pelvis (mentioned gently as a diagnostic option)",
                "",
                "For PCOS / PCOD:",
                "  • Hormone blood tests: Measures androgens, insulin, and thyroid levels",
                "  • Pelvic ultrasound: Assesses ovarian patterns and size",
                "  • Blood sugar and cholesterol tests: Evaluate metabolic health",
                "",
                "Important reminder: Your healthcare provider will determine which tests are appropriate for your individual situation.",
              ],
            },
          ],
        },
        nutrition: {
          title: "Nutrition & Wellness",
          subsections: [
            {
              heading: "Anti-Inflammatory Foods",
              items: [
                "Foods commonly suggested for hormonal and inflammatory health:",
                "  • Leafy greens: Spinach, kale, and arugula",
                "  • Fatty fish: Rich in omega-3s (salmon, mackerel, sardines)",
                "  • Nuts and seeds: Almonds, walnuts, flax seeds, and chia seeds",
                "  • Berries: Blueberries, strawberries, and raspberries",
                "  • Whole grains: Brown rice, oats, and quinoa",
                "  • Spices: Turmeric and ginger for anti-inflammatory benefits",
                "",
                "Keep in mind: Some women choose to reduce processed foods and added sugars. Responses to food vary significantly from person to person.",
              ],
            },
            {
              heading: "Cycle Syncing Nutrition",
              items: [
                "Menstrual Phase (Days 1-5):",
                "  • Focus on: Iron-rich foods, warm meals, and hydration",
                "  • Examples: Red vegetables, lentils, warm broths, herbal teas",
                "",
                "Follicular Phase (Days 6-14):",
                "  • Focus on: Fresh vegetables, lighter meals, and raw foods",
                "  • Examples: Salads, fresh fruits, seeds, light grains",
                "",
                "Ovulatory Phase (Days 15-17):",
                "  • Focus on: Balanced meals with antioxidants",
                "  • Examples: Colorful vegetables, proteins, fruits",
                "",
                "Luteal Phase (Days 18-28):",
                "  • Focus on: Magnesium-rich foods and complex carbohydrates",
                "  • Examples: Dark chocolate (70%+), nuts, whole grains, leafy greens",
                "",
                "Remember: These are optional suggestions, not rules. Listen to your body.",
              ],
            },
            {
              heading: "Supplements & Evidence",
              items: [
                "Magnesium:",
                "  • Commonly used for: Muscle relaxation, period cramps, and anxiety",
                "  • Research status: Supportive evidence for menstrual health",
                "",
                "Omega-3 Fatty Acids:",
                "  • Commonly used for: Reducing inflammation and supporting mood",
                "  • Research status: Emerging research shows promise",
                "",
                "Vitamin D:",
                "  • Commonly used for: Hormonal health and mood support",
                "  • Research status: Mixed research; deficiency linked to PCOS",
                "",
                "Inositol (Myo-inositol & D-chiro-inositol):",
                "  • Commonly used for: PCOS and ovulatory support",
                "  • Research status: Growing research specifically for PCOS",
                "",
                "Important: Always consult a healthcare professional before starting any supplement regimen.",
              ],
            },
          ],
        },
        movement: {
          title: "Movement & Exercise",
          subsections: [
            {
              heading: "Gentle Yoga Practices",
              items: [
                "Child's Pose (Balasana):",
                "  • Relaxes the lower back and pelvis",
                "  • Hold for 5-10 deep breaths, repeat as needed",
                "",
                "Cat–Cow (Marjaryasana–Bitilasana):",
                "  • Gentle spinal mobility and abdominal release",
                "  • Move slowly between poses with each breath",
                "",
                "Reclining Bound Angle Pose (Supta Baddha Konasana):",
                "  • Pelvic relaxation and calming the nervous system",
                "  • Support knees with pillows if needed",
                "",
                "Supine Spinal Twist:",
                "  • Eases abdominal tension and bloating",
                "  • Hold each side for 5-10 breaths",
                "",
                "Legs-Up-the-Wall (Viparita Karani):",
                "  • Improves circulation and supports nervous system calming",
                "  • Hold for 5-15 minutes for best effect",
                "",
                "Guidance: Move slowly, focus on breathing, and avoid pushing into pain.",
              ],
            },
            {
              heading: "Exercise by Cycle Phase",
              items: [
                "Menstrual Phase (Days 1-5):",
                "  • Focus: Rest, stretching, and gentle movement",
                "  • Examples: Restorative yoga, short walks, gentle swimming",
                "",
                "Follicular Phase (Days 6-14):",
                "  • Focus: Light cardio and strength training",
                "  • Examples: Jogging, cycling, pilates, weight training",
                "",
                "Ovulatory Phase (Days 15-17):",
                "  • Focus: Higher-energy workouts if comfortable",
                "  • Examples: HIIT classes, running, intense dancing",
                "",
                "Luteal Phase (Days 18-28):",
                "  • Focus: Slower movement and recovery-focused exercise",
                "  • Examples: Yoga, hiking, resistance training at moderate intensity",
                "",
                "Listen to your body: Some days you may need more rest, and that's perfectly okay.",
              ],
            },
            {
              heading: "Pain Management Through Movement",
              items: [
                "Short, frequent walks:",
                "  • Even 10-15 minute walks can help ease period pain and improve mood",
                "",
                "Gentle stretching before sleep:",
                "  • Reduces tension and supports better sleep quality",
                "",
                "Combining heat therapy with movement:",
                "  • Use a heating pad with gentle yoga for maximum comfort",
                "",
                "Avoiding high-impact exercise during flare-ups:",
                "  • Switch to gentler options when symptoms are severe",
                "",
                "Progressive movement:",
                "  • Start with gentle activity and gradually increase intensity as you feel better",
              ],
            },
          ],
        },
        mental: {
          title: "Mental Health",
          subsections: [
            {
              heading: "Managing Anxiety & Depression",
              items: [
                "Understanding the connection:",
                "  • Mood swings related to hormonal changes are real and valid",
                "  • Anxiety linked to chronic pain is common and treatable",
                "  • Feeling dismissed or misunderstood can compound symptoms",
                "",
                "Coping strategies:",
                "  • Journaling: Track both symptoms and emotions to identify patterns",
                "  • Setting realistic expectations: Be compassionate with yourself",
                "  • Seeking professional mental health support when needed",
                "",
                "Small actions that help:",
                "  • Connecting with supportive communities",
                "  • Limiting exposure to stigmatizing content or people",
                "  • Celebrating small wins in your health journey",
              ],
            },
            {
              heading: "Meditation & Breathing",
              items: [
                "Deep Belly Breathing:",
                "  • Breathe in through your nose for 4 counts",
                "  • Hold for 4 counts, then exhale through your mouth for 4 counts",
                "  • Repeat 10 times, twice daily",
                "",
                "4–7–8 Breathing:",
                "  • Inhale for 4 counts, hold for 7 counts, exhale for 8 counts",
                "  • Excellent for calming anxiety and supporting sleep",
                "",
                "Body Scan Meditation:",
                "  • Lie down and mentally scan from your toes to your head",
                "  • Notice any tension and consciously relax each area",
                "  • Practice 10-15 minutes before bed",
                "",
                "Guided Relaxation:",
                "  • Use meditation apps or YouTube for guided sessions",
                "  • Aim for 5-10 minutes daily for best results",
              ],
            },
            {
              heading: "Finding Community Support",
              items: [
                "Why community matters:",
                "  • Shared experiences validate your struggles",
                "  • Learning from others' journeys can be empowering",
                "  • Feeling less alone makes a significant difference",
                "",
                "Finding supportive spaces:",
                "  • Online support groups: Reddit communities, Facebook groups, Discord servers",
                "  • Offline support: Local meetups, yoga classes, and therapy groups",
                "  • Professional networks: Doctor-recommended support groups",
                "",
                "Choosing evidence-based, respectful communities:",
                "  • Look for spaces moderated by medical professionals or trained facilitators",
                "  • Avoid communities promoting unproven treatments as cures",
                "  • Seek groups focused on validation and information, not diagnosis",
                "",
                "Trust your instincts: If a community doesn't feel supportive, it's okay to move on.",
              ],
            },
          ],
        },
      },
      closing: {
        title: "Your Health, Your Choice",
        content:
          "These resources are meant to inform and empower, not replace professional medical advice. Every body is different. Always work with your healthcare provider to find what's best for you.",
      },
    },
    hi: {
      title: "संसाधन और समर्थन",
      subtitle: "आपकी स्वास्थ्य यात्रा का समर्थन करने के लिए ज्ञान और उपकरण",
      disclaimer:
        "ये संसाधन आपके शरीर को समझने और समर्थन करने में मदद के लिए डिज़ाइन किए गए हैं। ये पेशेवर चिकित्सा देखभाल का विकल्प नहीं हैं।",
      sections: {
        medical: {
          title: "चिकित्सा मार्गदर्शन",
          subsections: [
            {
              heading: "स्त्री रोग विशेषज्ञ से कब मिलें",
              items: [
                "अवधि दर्द जो:",
                "  • दैनिक गतिविधियों, काम या नींद को बाधित करता है",
                "  • बार-बार दर्द की दवा की आवश्यकता होती है",
                "  • समय के साथ बिगड़ता जा रहा है",
                "",
                "अनियमित मासिक धर्म:",
                "  • बार-बार छूटे हुए मासिक धर्म",
                "  • 21 दिन से कम या 35 दिन से अधिक चक्र",
                "",
                "भारी या लंबे समय तक रक्तस्राव:",
                "  • 7 दिन से अधिक समय तक रक्तस्राव",
                "  • बार-बार बड़े थक्के",
                "  • हर 1-2 घंटे में पैड/टैम्पन बदलने की आवश्यकता",
                "",
                "मासिक धर्म के बाहर दर्द:",
                "  • लगातार श्रोणि दर्द",
                "  • आंत्र आंदोलन या पेशाब के दौरान दर्द",
                "  • संभोग के दौरान या बाद में दर्द",
                "",
                "हार्मोनल लक्षण:",
                "  • अचानक वजन में परिवर्तन",
                "  • अत्यधिक चेहरा या शरीर का बाल",
                "  • खोपड़ी पर बालों का पतला पड़ना",
                "  • गंभीर या लगातार मुँहासे",
                "",
                "चिकित्सीय समर्थन लेना आपके स्वास्थ्य को समझने की दिशा में एक सक्रिय कदम है।",
              ],
            },
            {
              heading: "डॉक्टर के अपॉइंटमेंट की तैयारी",
              items: [
                "ये विवरण ट्रैक करें:",
                "  • चक्र की लंबाई और नियमितता",
                "  • दर्द का स्थान, समय और तीव्रता",
                "  • चक्र के दौरान मानसिकता में परिवर्तन",
                "  • महीने दर महीने दोहराए जाने वाले लक्षण",
                "",
                "अपने लक्षणों का वर्णन कैसे करें:",
                "  • दर्द कब शुरू होता है",
                "  • यह कहां होता है",
                "  • यह कितना तीव्र है (1-10 पैमाने का उपयोग करें)",
                "  • क्या इसे बेहतर या बदतर बनाता है",
                "",
                "अपने डॉक्टर से पूछने के लिए सवाल:",
                "  • ये लक्षण किन स्थितियों को समझा सकते हैं?",
                "  • कौन से परीक्षण स्पष्ट करने में मदद कर सकते हैं?",
                "  • क्या जीवनशैली परिवर्तन इलाज के साथ सहायक हैं?",
                "",
                "सुझाव: अपने स्वास्थ्य सेवा प्रदाता के लिए इस जानकारी को व्यवस्थित करने के लिए Aarohi की लक्षण रिपोर्ट का उपयोग करें।",
              ],
            },
            {
              heading: "चिकित्सा परीक्षणों को समझना",
              items: [
                "एंडोमेट्रियोसिस के लिए:",
                "  • श्रोणि अल्ट्रासाउंड: एंडोमेट्रियल सिस्ट का पता लगा सकता है लेकिन एंडोमेट्रियोसिस को बाहर नहीं निकालता",
                "  • MRI स्कैन: कुछ मामलों में विस्तृत इमेजिंग के लिए उपयोग",
                "  • लैप्रोस्कोपी: एक सर्जिकल प्रक्रिया जो श्रोणि को सीधे देखती है",
                "",
                "PCOS / PCOD के लिए:",
                "  • हार्मोन रक्त परीक्षण: एंड्रोजन, इंसुलिन और थायराइड स्तर को मापता है",
                "  • श्रोणि अल्ट्रासाउंड: अंडाशय के पैटर्न और आकार का आकलन करता है",
                "  • रक्त शर्करा और कोलेस्ट्रॉल परीक्षण: चयापचय स्वास्थ्य का मूल्यांकन करता है",
                "",
                "महत्वपूर्ण: आपका स्वास्थ्य सेवा प्रदाता यह निर्धारित करेगा कि आपके लिए कौन से परीक्षण उपयुक्त हैं।",
              ],
            },
          ],
        },
        nutrition: {
          title: "पोषण और wellness",
          subsections: [
            {
              heading: "विरोधी भड़काऊ खाद्य पदार्थ",
              items: [
                "हार्मोनल और सूजन स्वास्थ्य के लिए आमतौर पर सुझाए गए खाद्य पदार्थ:",
                "  • पत्तेदार सब्जियां: पालक, केल, और रॉकेट",
                "  • वसायुक्त मछली: ओमेगा-3s में समृद्ध (सामन, मैकेरल, सार्डिन)",
                "  • नट्स और बीज: बादाम, अखरोट, अलसी और चिया के बीज",
                "  • बेरीज: ब्लूबेरी, स्ट्रॉबेरी और रास्पबेरी",
                "  • साबुत अनाज: भूरे चावल, दलिया और क्विनोआ",
                "  • मसाले: हल्दी और अदरक विरोधी भड़काऊ लाभों के लिए",
                "",
                "ध्यान में रखें: कुछ महिलाएं प्रसंस्कृत खाद्य पदार्थों और अतिरिक्त चीनी को कम करने का विकल्प चुनती हैं। भोजन की प्रतिक्रियाएं लोगों में काफी भिन्न होती हैं।",
              ],
            },
            {
              heading: "चक्र सिंक्रोनाइजिंग पोषण",
              items: [
                "मासिक धर्म चरण (दिन 1-5):",
                "  • ध्यान दें: आयरन युक्त खाद्य पदार्थ, गर्म भोजन और जलयोजन",
                "  • उदाहरण: लाल सब्जियां, दाल, गर्म शोरबा, हर्बल चाय",
                "",
                "कूपिक चरण (दिन 6-14):",
                "  • ध्यान दें: ताजी सब्जियां, हल्का भोजन और कच्चा खाना",
                "  • उदाहरण: सलाद, ताजे फल, बीज, हल्का अनाज",
                "",
                "डिम्बोत्सर्जन चरण (दिन 15-17):",
                "  • ध्यान दें: एंटीऑक्सिडेंट के साथ संतुलित भोजन",
                "  • उदाहरण: रंगीन सब्जियां, प्रोटीन, फल",
                "",
                "ल्यूटल चरण (दिन 18-28):",
                "  • ध्यान दें: मैग्नीशियम युक्त खाद्य पदार्थ और जटिल कार्बोहाइड्रेट",
                "  • उदाहरण: डार्क चॉकलेट (70% +), नट्स, साबुत अनाज, पत्तेदार सब्जियां",
                "",
                "याद रखें: ये वैकल्पिक सुझाव हैं, नियम नहीं। अपने शरीर की सुनो।",
              ],
            },
            {
              heading: "Supplements और साक्ष्य",
              items: [
                "मैग्नीशियम:",
                "  • आमतौर पर उपयोग के लिए: मांसपेशियों में छूट, मासिक दर्द और चिंता",
                "  • अनुसंधान स्थिति: मासिक स्वास्थ्य के लिए सहायक साक्ष्य",
                "",
                "ओमेगा-3 फैटी एसिड:",
                "  • आमतौर पर उपयोग के लिए: सूजन को कम करना और मानसिकता का समर्थन करना",
                "  • अनुसंधान स्थिति: उभरते अनुसंधान वादे दिखाते हैं",
                "",
                "विटामिन डी:",
                "  • आमतौर पर उपयोग के लिए: हार्मोनल स्वास्थ्य और मानसिकता समर्थन",
                "  • अनुसंधान स्थिति: मिश्रित अनुसंधान; PCOS से जुड़ी कमी",
                "",
                "इनोसिटोल (Myo-inositol और D-chiro-inositol):",
                "  • आमतौर पर उपयोग के लिए: PCOS और ओवुलेटरी समर्थन",
                "  • अनुसंधान स्थिति: PCOS के लिए विशेष रूप से बढ़ता हुआ अनुसंधान",
                "",
                "महत्वपूर्ण: कोई भी पूरक शुरू करने से पहले हमेशा एक स्वास्थ्य सेवा पेशेदार से परामर्श लें।",
              ],
            },
          ],
        },
        movement: {
          title: "आंदोलन और व्यायाम",
          subsections: [
            {
              heading: "सौम्य योग अभ्यास",
              items: [
                "बाल मुद्रा (Balasana):",
                "  • निचली पीठ और श्रोणि को आराम देता है",
                "  • 5-10 गहरी सांसों के लिए रखें, आवश्यकतानुसार दोहराएं",
                "",
                "बिल्ली-गाय (Marjaryasana–Bitilasana):",
                "  • सौम्य रीढ़ की गतिशीलता और पेट की रिहाई",
                "  • प्रत्येक सांस के साथ मुद्राओं के बीच धीरे-धीरे चलें",
                "",
                "रिक्लाइनिंग बाउंड एंगल पोज़ (Supta Baddha Konasana):",
                "  • श्रोणि विश्राम और तंत्रिका तंत्र को शांत करना",
                "  • यदि आवश्यक हो तो घुटनों को तकिए से सहारा दें",
                "",
                "Supine Spinal Twist:",
                "  • पेट के तनाव और सूजन को कम करता है",
                "  • प्रत्येक पक्ष को 5-10 सांसों के लिए रखें",
                "",
                "Legs-Up-the-Wall (Viparita Karani):",
                "  • परिसंचरण में सुधार और तंत्रिका तंत्र को शांत करता है",
                "  • सर्वोत्तम प्रभाव के लिए 5-15 मिनट तक रखें",
                "",
                "मार्गदर्शन: धीरे-धीरे चलें, सांस पर ध्यान दें, और दर्द में न जाएं।",
              ],
            },
            {
              heading: "चक्र चरण द्वारा व्यायाम",
              items: [
                "मासिक धर्म चरण (दिन 1-5):",
                "  • ध्यान: आराम, खिंचाव और सौम्य आंदोलन",
                "  • उदाहरण: Restorative योग, छोटी सैर, सौम्य तैराकी",
                "",
                "कूपिक चरण (दिन 6-14):",
                "  • ध्यान: हल्का कार्डियो और शक्ति प्रशिक्षण",
                "  • उदाहरण: जॉगिंग, साइकिल चलाना, पिलेट्स, भार प्रशिक्षण",
                "",
                "डिम्बोत्सर्जन चरण (दिन 15-17):",
                "  • ध्यान: यदि आरामदायक हो तो उच्च-ऊर्जा कसरत",
                "  • उदाहरण: HIIT कक्षाएं, दौड़ना, तीव्र नृत्य",
                "",
                "ल्यूटल चरण (दिन 18-28):",
                "  • ध्यान: धीमी गति से आंदोलन और पुनर्प्राप्ति-केंद्रित व्यायाम",
                "  • उदाहरण: योग, लंबी पैदल यात्रा, मध्यम तीव्रता पर प्रतिरोध प्रशिक्षण",
                "",
                "अपने शरीर को सुनो: कुछ दिन आपको अधिक आराम की आवश्यकता हो सकती है, और यह बिल्कुल ठीक है।",
              ],
            },
            {
              heading: "आंदोलन के माध्यम से दर्द प्रबंधन",
              items: [
                "छोटी, बार-बार की सैर:",
                "  • यहां तक कि 10-15 मिनट की सैर अवधि के दर्द को कम करने और मानसिकता में सुधार कर सकती है",
                "",
                "नींद से पहले सौम्य खिंचाव:",
                "  • तनाव को कम करता है और बेहतर नींद की गुणवत्ता का समर्थन करता है",
                "",
                "आंदोलन के साथ गर्मी चिकित्सा को जोड़ना:",
                "  • अधिकतम आराम के लिए हीटिंग पैड के साथ सौम्य योग का उपयोग करें",
                "",
                "फ्लेयर-अप्स के दौरान उच्च-प्रभाव व्यायाम से बचना:",
                "  • लक्षण गंभीर होने पर सौम्य विकल्पों पर स्विच करें",
                "",
                "प्रगतिशील आंदोलन:",
                "  • सौम्य गतिविधि के साथ शुरू करें और जैसे-जैसे आप बेहतर महसूस करें तीव्रता बढ़ाएं",
              ],
            },
          ],
        },
        mental: {
          title: "मानसिक स्वास्थ्य",
          subsections: [
            {
              heading: "चिंता और अवसाद का प्रबंधन",
              items: [
                "कनेक्शन को समझना:",
                "  • हार्मोनल परिवर्तनों से संबंधित मानसिकता में बदलाव वास्तविक और वैध हैं",
                "  • पुरानी दर्द से जुड़ी चिंता सामान्य और इलाज योग्य है",
                "  • असंतोष से बाहर नहीं निकलना लक्षणों को बढ़ा सकता है",
                "",
                "रणनीतियाँ का सामना:",
                "  • जर्नलिंग: पैटर्न की पहचान करने के लिए लक्षण और भावनाओं दोनों को ट्रैक करें",
                "  • यथार्थवादी अपेक्षाओं को सेट करना: अपने साथ दयालु बनें",
                "  • आवश्यकतानुसार पेशेवर मानसिक स्वास्थ्य समर्थन लेना",
                "",
                "छोटी कार्रवाइयां जो मदद करती हैं:",
                "  • सहायक समुदायों से जुड़ना",
                "  • अपमानजनक सामग्री या लोगों के संपर्क को सीमित करना",
                "  • अपनी स्वास्थ्य यात्रा में छोटी जीत का जश्न मनाना",
              ],
            },
            {
              heading: "ध्यान और श्वास",
              items: [
                "गहरी पेट की श्वास:",
                "  • अपनी नाक से 4 गिनती के लिए सांस लें",
                "  • 4 गिनती के लिए रखें, फिर 4 गिनती के लिए अपने मुंह से सांस छोड़ें",
                "  • 10 बार दोहराएं, दिन में दो बार",
                "",
                "4-7-8 श्वास:",
                "  • 4 गिनती के लिए साँस लें, 7 गिनती के लिए रखें, 8 गिनती के लिए साँस छोड़ें",
                "  • चिंता को शांत करने और नींद का समर्थन करने के लिए उत्कृष्ट",
                "",
                "शरीर स्कैन ध्यान:",
                "  • लेट जाएं और अपनी पैर की अंगुली से अपने सिर तक मानसिक रूप से स्कैन करें",
                "  • किसी भी तनाव को नोटिस करें और सचेत रूप से प्रत्येक क्षेत्र को आराम दें",
                "  • सोने से पहले 10-15 मिनट का अभ्यास करें",
                "",
                "निर्देशित विश्राम:",
                "  • निर्देशित सत्रों के लिए ध्यान ऐप्स या YouTube का उपयोग करें",
                "  • सर्वोत्तम परिणामों के लिए दैनिक 5-10 मिनट का लक्ष्य रखें",
              ],
            },
            {
              heading: "समुदाय समर्थन खोजना",
              items: [
                "समुदाय क्यों महत्वपूर्ण है:",
                "  • साझा अनुभव आपके संघर्षों को मान्य करते हैं",
                "  • दूसरों की यात्राओं से सीखना सशक्त हो सकता है",
                "  • अकेला महसूस न करना एक महत्वपूर्ण अंतर बनाता है",
                "",
                "सहायक स्थान ढूंढना:",
                "  • ऑनलाइन समर्थन समूह: Reddit समुदाय, Facebook समूह, Discord सर्वर",
                "  • ऑफलाइन समर्थन: स्थानीय मेलजोल, योग कक्षाएं, और चिकित्सा समूह",
                "  • व्यावसायिक नेटवर्क: डॉक्टर-अनुशंसित समर्थन समूह",
                "",
                "साक्ष्य-आधारित, सम्मानजनक समुदायों का चयन:",
                "  • चिकित्सा पेशेवरों या प्रशिक्षित सुविधादाताओं द्वारा संचालित स्थान खोजें",
                "  • ऐसे समुदायों से बचें जो अप्रमाणित उपचारों को इलाज के रूप में बढ़ावा देते हैं",
                "  • सत्यापन और जानकारी पर केंद्रित समूहों की तलाश करें, निदान नहीं",
                "",
                "अपनी प्रवृत्ति पर विश्वास करें: यदि कोई समुदाय सहायक नहीं लगता है, तो आगे बढ़ना ठीक है।",
              ],
            },
          ],
        },
      },
      closing: {
        title: "आपका स्वास्थ्य, आपकी पसंद",
        content:
          "ये संसाधन सूचित करने और सशक्त बनाने के लिए हैं, पेशेवर चिकित्सा सलाह की जगह नहीं। हर शरीर अलग है। हमेशा अपने स्वास्थ्य सेवा प्रदाता के साथ काम करें कि आपके लिए क्या सबसे अच्छा है।",
      },
    },
  }

  const currentLang = language as "en" | "hi"
  const content = resources[currentLang]
  const sectionKeys = Object.keys(content.sections) as Array<keyof typeof content.sections>

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <AppHeader language={language} onLanguageChange={setLanguage} />

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <section className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">{content.title}</h1>
          <p className="text-lg text-muted-foreground mb-4">{content.subtitle}</p>
          <div className="bg-accent/10 border border-accent/30 p-4 rounded-2xl text-sm text-muted-foreground">
            {content.disclaimer}
          </div>
        </section>

        {/* All Sections */}
        {sectionKeys.map((sectionKey) => {
          const section = content.sections[sectionKey]
          const sectionId = `section-${sectionKey}`

          return (
            <section key={sectionKey} className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">{section.title}</h2>

              <div className="space-y-4">
                {section.subsections.map((subsection, idx) => (
                  <div
                    key={idx}
                    className="card-soft"
                    onClick={() =>
                      setExpandedSection(expandedSection === `${sectionId}-${idx}` ? null : `${sectionId}-${idx}`)
                    }
                  >
                    <button className="w-full text-left flex items-center justify-between py-2">
                      <h3 className="text-lg font-semibold text-foreground">{subsection.heading}</h3>
                      <span
                        className={`text-2xl transition-transform duration-300 ${expandedSection === `${sectionId}-${idx}` ? "rotate-180" : ""}`}
                      >
                        ▼
                      </span>
                    </button>

                    {expandedSection === `${sectionId}-${idx}` && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <div className="space-y-2">
                          {subsection.items.map((item, itemIdx) => (
                            <p
                              key={itemIdx}
                              className={`text-muted-foreground leading-relaxed ${item.startsWith("  ") ? "ml-4" : ""}`}
                            >
                              {item}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )
        })}

        {/* Closing Section */}
        <section className="bg-primary/5 border border-primary/20 p-8 rounded-3xl text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">{content.closing.title}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{content.closing.content}</p>
        </section>
      </main>
    </div>
  )
}
