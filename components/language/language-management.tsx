"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Languages, Globe, Volume2, Type, Smartphone, Settings, Download, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function LanguageManagement() {
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [textSize, setTextSize] = useState("medium")
  const [textToSpeechEnabled, setTextToSpeechEnabled] = useState(true)
  const [highContrastEnabled, setHighContrastEnabled] = useState(false)
  const [installingLanguages, setInstallingLanguages] = useState<string[]>([])
  const { toast } = useToast()

  const supportedLanguages = [
    { code: "en", name: "English", nativeName: "English", flag: "🇺🇸", installed: true },
    { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳", installed: true },
    { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇧🇩", installed: true },
    { code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳", installed: false },
    { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳", installed: false },
    { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳", installed: true },
    { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳", installed: false },
    { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", flag: "🇮🇳", installed: false },
    { code: "ml", name: "Malayalam", nativeName: "മലയാളം", flag: "🇮🇳", installed: false },
    { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", flag: "🇮🇳", installed: false },
    { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", flag: "🇮🇳", installed: false },
    { code: "as", name: "Assamese", nativeName: "অসমীয়া", flag: "🇮🇳", installed: false },
  ]

  const accessibilityFeatures = [
    {
      name: "Voice Navigation",
      description: "Navigate the platform using voice commands",
      enabled: voiceEnabled,
      toggle: setVoiceEnabled,
    },
    {
      name: "Text-to-Speech",
      description: "Listen to content being read aloud",
      enabled: textToSpeechEnabled,
      toggle: setTextToSpeechEnabled,
    },
    {
      name: "High Contrast Mode",
      description: "Improve visibility with high contrast colors",
      enabled: highContrastEnabled,
      toggle: setHighContrastEnabled,
    },
    {
      name: "Large Text Mode",
      description: "Increase text size for better readability",
      enabled: textSize === "large",
      toggle: () => setTextSize(textSize === "large" ? "medium" : "large"),
    },
  ]

  const translationStats = [
    { label: "Languages Supported", value: "12", icon: Languages },
    { label: "Content Translated", value: "95%", icon: Globe },
    { label: "Voice Support", value: "8", icon: Volume2 },
    { label: "Active Users", value: "2.4M", icon: Smartphone },
  ]

  const handleLanguageInstall = async (languageCode: string) => {
    const language = supportedLanguages.find((l) => l.code === languageCode)
    if (!language) return

    setInstallingLanguages((prev) => [...prev, languageCode])

    try {
      toast({
        title: "Installing Language Pack",
        description: `Installing ${language.name} language pack...`,
      })

      await new Promise((resolve) => setTimeout(resolve, 3000))

      const updatedLanguages = supportedLanguages.map((lang) =>
        lang.code === languageCode ? { ...lang, installed: true } : lang,
      )

      toast({
        title: "Installation Complete",
        description: `${language.name} language pack has been successfully installed.`,
      })
    } catch (error) {
      toast({
        title: "Installation Failed",
        description: `Failed to install ${language.name} language pack. Please try again.`,
        variant: "destructive",
      })
    } finally {
      setInstallingLanguages((prev) => prev.filter((code) => code !== languageCode))
    }
  }

  const handleLanguageChange = (languageCode: string) => {
    const language = supportedLanguages.find((l) => l.code === languageCode)
    if (!language) return

    setSelectedLanguage(languageCode)

    toast({
      title: "Language Changed",
      description: `Interface language changed to ${language.name}. The page will refresh to apply changes.`,
    })

    setTimeout(() => {
      window.location.reload()
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Language & Accessibility</h1>
        <p className="text-blue-100">
          Customize your language preferences and accessibility settings for a better experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {translationStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="languages" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="languages">Languages</TabsTrigger>
          <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="languages" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Current Language
              </CardTitle>
              <CardDescription>Select your preferred language for the platform interface</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl">{supportedLanguages.find((l) => l.code === selectedLanguage)?.flag}</div>
                <div>
                  <h3 className="font-semibold text-lg">
                    {supportedLanguages.find((l) => l.code === selectedLanguage)?.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {supportedLanguages.find((l) => l.code === selectedLanguage)?.nativeName}
                  </p>
                </div>
              </div>
              <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {supportedLanguages
                    .filter((l) => l.installed)
                    .map((language) => (
                      <SelectItem key={language.code} value={language.code}>
                        <div className="flex items-center gap-2">
                          <span>{language.flag}</span>
                          <span>{language.name}</span>
                          <span className="text-muted-foreground">({language.nativeName})</span>
                        </div>
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Available Language Packs</CardTitle>
              <CardDescription>
                Download additional languages to use the platform in your preferred language
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {supportedLanguages.map((language) => (
                  <div key={language.code} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{language.flag}</span>
                        <div>
                          <h4 className="font-medium">{language.name}</h4>
                          <p className="text-sm text-muted-foreground">{language.nativeName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {language.installed ? (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Installed
                          </Badge>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleLanguageInstall(language.code)}
                            disabled={installingLanguages.includes(language.code)}
                          >
                            {installingLanguages.includes(language.code) ? (
                              <>
                                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary mr-2"></div>
                                Installing...
                              </>
                            ) : (
                              <>
                                <Download className="mr-2 h-3 w-3" />
                                Install
                              </>
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accessibility" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Accessibility Features
              </CardTitle>
              <CardDescription>Enable features to make the platform more accessible and easier to use</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accessibilityFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{feature.name}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                    <Switch checked={feature.enabled} onCheckedChange={feature.toggle} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="h-5 w-5" />
                Text Size Preferences
              </CardTitle>
              <CardDescription>Adjust text size for better readability</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Text Size</label>
                  <Select value={textSize} onValueChange={setTextSize}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium (Default)</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="extra-large">Extra Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="p-4 border rounded-lg">
                  <p
                    className={`${textSize === "small" ? "text-sm" : textSize === "large" ? "text-lg" : textSize === "extra-large" ? "text-xl" : "text-base"}`}
                  >
                    Sample text: This is how text will appear with your selected size setting.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Language Settings</CardTitle>
              <CardDescription>Configure advanced language and localization preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Auto-detect Language</h4>
                  <p className="text-sm text-muted-foreground">
                    Automatically detect and switch to your browser's language
                  </p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Regional Number Format</h4>
                  <p className="text-sm text-muted-foreground">
                    Use Indian number format (₹1,00,000 instead of ₹100,000)
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">Date Format</h4>
                  <p className="text-sm text-muted-foreground">Use DD/MM/YYYY format instead of MM/DD/YYYY</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-5 w-5" />
                Voice & Audio Settings
              </CardTitle>
              <CardDescription>Configure voice navigation and audio feedback</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Voice Language</label>
                <Select defaultValue="hi">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="hi">Hindi (हिन्दी)</SelectItem>
                    <SelectItem value="bn">Bengali (বাংলা)</SelectItem>
                    <SelectItem value="ta">Tamil (தமிழ்)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Speech Rate</label>
                <Select defaultValue="normal">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="slow">Slow</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="fast">Fast</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
