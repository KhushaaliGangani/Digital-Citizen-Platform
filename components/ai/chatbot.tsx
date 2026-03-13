"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Mic, MicOff, Send, Bot, User, Volume2, Languages } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
  language?: string
}

interface ChatbotProps {
  userRole: "citizen" | "business" | "admin"
}

export default function AIChatbot({ userRole }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "नमस्ते! मैं आपका डिजिटल सहायक हूं। मैं सरकारी सेवाओं, स्थानीय व्यापार, और नागरिक सेवाओं के बारे में आपकी मदद कर सकता हूं। आप मुझसे हिंदी, अंग्रेजी या अपनी स्थानीय भाषा में बात कर सकते हैं।",
      timestamp: new Date(),
      language: "hi",
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState("hi")
  const [isTyping, setIsTyping] = useState(false)
  const { toast } = useToast()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const languages = [
    { code: "hi", name: "हिंदी", flag: "🇮🇳" },
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "bn", name: "বাংলা", flag: "🇧🇩" },
    { code: "te", name: "తెలుగు", flag: "🇮🇳" },
    { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
    { code: "gu", name: "ગુજરાતી", flag: "🇮🇳" },
    { code: "mr", name: "मराठी", flag: "🇮🇳" },
    { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳" },
  ]

  const quickActions = {
    citizen: [
      { text: "Apply for PAN Card", query: "How to apply for PAN card online?" },
      { text: "Check Aadhaar Status", query: "Check my Aadhaar card status" },
      { text: "Find Nearby Hospital", query: "Show me nearby hospitals" },
      { text: "Public Transport", query: "Bus timings and routes" },
      { text: "Pay Property Tax", query: "How to pay property tax online?" },
      { text: "Report Issue", query: "Report a civic issue in my area" },
    ],
    business: [
      { text: "GST Registration", query: "How to register for GST?" },
      { text: "Business License", query: "Apply for business license" },
      { text: "Update Directory", query: "Update my business listing" },
      { text: "Event Promotion", query: "Promote my business event" },
      { text: "Customer Analytics", query: "Show my customer insights" },
      { text: "Payment Setup", query: "Setup UPI payments for business" },
    ],
    admin: [
      { text: "City Analytics", query: "Show city performance metrics" },
      { text: "User Management", query: "Manage platform users" },
      { text: "Service Monitoring", query: "Monitor government services" },
      { text: "Emergency Alerts", query: "Send emergency notification" },
      { text: "Content Moderation", query: "Review reported content" },
      { text: "System Health", query: "Check platform system status" },
    ],
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async (message: string = inputMessage) => {
    if (!message.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: message,
      timestamp: new Date(),
      language: selectedLanguage,
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(message, userRole, selectedLanguage)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: botResponse,
        timestamp: new Date(),
        language: selectedLanguage,
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (query: string, role: string, language: string): string => {
    const responses = {
      hi: {
        pan: "PAN कार्ड के लिए आवेदन करने के लिए: 1) NSDL या UTIITSL की वेबसाइट पर जाएं 2) Form 49A भरें 3) आवश्यक दस्तावेज अपलोड करें 4) ₹107 शुल्क का भुगतान करें। आपका PAN 15-20 दिनों में तैयार हो जाएगा।",
        aadhaar:
          "आधार कार्ड की स्थिति जांचने के लिए UIDAI की वेबसाइट पर जाएं और अपना 14-अंकीय enrollment number डालें। आप SMS से भी जांच सकते हैं।",
        hospital:
          "आपके नजदीकी अस्पताल: 1) सिटी हॉस्पिटल (2 किमी) 2) जनरल हॉस्पिटल (3.5 किमी) 3) प्राइवेट केयर (4 किमी)। आपातकाल के लिए 108 डायल करें।",
        transport:
          "बस सेवा: रूट 45A - हर 15 मिनट, रूट 23B - हर 20 मिनट। मेट्रो: ब्लू लाइन 6 AM से 11 PM तक। रियल-टाइम ट्रैकिंग के लिए ऐप डाउनलोड करें।",
        default: "मैं आपकी मदद करने के लिए यहां हूं। कृपया अपना प्रश्न स्पष्ट रूप से बताएं या ऊपर दिए गए विकल्पों में से चुनें।",
      },
      en: {
        pan: "To apply for PAN Card: 1) Visit NSDL or UTIITSL website 2) Fill Form 49A 3) Upload required documents 4) Pay ₹107 fee. Your PAN will be ready in 15-20 days.",
        aadhaar:
          "To check Aadhaar status, visit UIDAI website and enter your 14-digit enrollment number. You can also check via SMS.",
        hospital:
          "Nearby hospitals: 1) City Hospital (2 km) 2) General Hospital (3.5 km) 3) Private Care (4 km). For emergency, dial 108.",
        transport:
          "Bus service: Route 45A - every 15 mins, Route 23B - every 20 mins. Metro: Blue Line 6 AM to 11 PM. Download app for real-time tracking.",
        default: "I'm here to help you. Please state your question clearly or choose from the options above.",
      },
    }

    const lang = language === "hi" ? "hi" : "en"
    const langResponses = responses[lang]

    if (query.toLowerCase().includes("pan")) return langResponses.pan
    if (query.toLowerCase().includes("aadhaar") || query.toLowerCase().includes("aadhar")) return langResponses.aadhaar
    if (query.toLowerCase().includes("hospital") || query.toLowerCase().includes("अस्पताल"))
      return langResponses.hospital
    if (
      query.toLowerCase().includes("bus") ||
      query.toLowerCase().includes("transport") ||
      query.toLowerCase().includes("बस")
    )
      return langResponses.transport

    return langResponses.default
  }

  const startVoiceRecognition = () => {
    if ("webkitSpeechRecognition" in window) {
      const recognition = new (window as any).webkitSpeechRecognition()
      recognition.lang = selectedLanguage === "hi" ? "hi-IN" : "en-IN"
      recognition.continuous = false
      recognition.interimResults = false

      recognition.onstart = () => {
        setIsListening(true)
        toast({
          title: "Voice Recognition Started",
          description: "Speak now...",
        })
      }

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInputMessage(transcript)
        setIsListening(false)
      }

      recognition.onerror = () => {
        setIsListening(false)
        toast({
          title: "Voice Recognition Error",
          description: "Please try again",
          variant: "destructive",
        })
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.start()
    } else {
      toast({
        title: "Voice Recognition Not Supported",
        description: "Please use text input",
        variant: "destructive",
      })
    }
  }

  const speakMessage = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = selectedLanguage === "hi" ? "hi-IN" : "en-IN"
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-blue-600" />
            AI सहायक / AI Assistant
          </CardTitle>
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4" />
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96 mb-4 border rounded-lg p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-4 flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {message.type === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    <span className="text-xs opacity-70">{message.timestamp.toLocaleTimeString()}</span>
                    {message.type === "bot" && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => speakMessage(message.content)}
                        className="h-6 w-6 p-0"
                      >
                        <Volume2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start mb-4">
                <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </ScrollArea>

          {/* Quick Actions */}
          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2">Quick Actions:</h4>
            <div className="flex flex-wrap gap-2">
              {quickActions[userRole].map((action, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="cursor-pointer hover:bg-blue-50"
                  onClick={() => handleSendMessage(action.query)}
                >
                  {action.text}
                </Badge>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="flex gap-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={selectedLanguage === "hi" ? "अपना प्रश्न यहां लिखें..." : "Type your question here..."}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
            />
            <Button onClick={startVoiceRecognition} variant={isListening ? "destructive" : "outline"} size="icon">
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            <Button onClick={() => handleSendMessage()} size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
