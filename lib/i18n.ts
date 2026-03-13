export const languages = {
  en: "English",
  hi: "हिंदी",
  mr: "मराठी",
  bn: "বাংলা",
  ta: "தமிழ்",
  te: "తెలుగు",
  kn: "ಕನ್ನಡ",
  gu: "ગુજરાતી",
  ml: "മലയാളം",
  pa: "ਪੰਜਾਬੀ",
  or: "ଓଡ଼ିଆ",
  as: "অসমীয়া",
}

export const translations = {
  en: {
    // Navigation
    dashboard: "Dashboard",
    services: "Government Services",
    businesses: "Local Businesses",
    events: "Community Events",
    transport: "Public Transport",
    emergency: "Emergency Services",
    digitalLiteracy: "Digital Literacy",
    notifications: "Notifications",

    // Government Services
    panCard: "PAN Card",
    aadhaar: "Aadhaar",
    digiLocker: "DigiLocker",
    umang: "UMANG",
    pmjay: "PM-JAY",
    eHospital: "e-Hospital",

    // Emergency Services
    police: "Police (100)",
    fire: "Fire Brigade (101)",
    ambulance: "Ambulance (102)",

    // Digital Literacy
    pmgdisha: "PMGDISHA",
    digitalIndia: "Digital India",
    basicComputer: "Basic Computer Skills",
    internetSafety: "Internet Safety",

    // Notifications
    governmentSchemes: "Government Schemes",
    localFestivals: "Local Festivals",
    emergencyAlerts: "Emergency Alerts",

    // Common
    currency: "₹",
    apply: "Apply",
    viewDetails: "View Details",
    download: "Download",
    upload: "Upload",
    submit: "Submit",
    cancel: "Cancel",
    save: "Save",
    edit: "Edit",
    delete: "Delete",
    search: "Search",
    filter: "Filter",
    sort: "Sort",

    // Festivals
    diwali: "Diwali",
    holi: "Holi",
    republicDay: "Republic Day",
    independenceDay: "Independence Day",
    gandhiJayanti: "Gandhi Jayanti",

    // States
    maharashtra: "Maharashtra",
    karnataka: "Karnataka",
    tamilNadu: "Tamil Nadu",
    westBengal: "West Bengal",
    gujarat: "Gujarat",
    rajasthan: "Rajasthan",
    uttarPradesh: "Uttar Pradesh",
    madhyaPradesh: "Madhya Pradesh",
    bihar: "Bihar",
    odisha: "Odisha",
    kerala: "Kerala",
    punjab: "Punjab",
    haryana: "Haryana",
    delhi: "Delhi",
  },
  hi: {
    // Navigation
    dashboard: "डैशबोर्ड",
    services: "सरकारी सेवाएं",
    businesses: "स्थानीय व्यवसाय",
    events: "सामुदायिक कार्यक्रम",
    transport: "सार्वजनिक परिवहन",
    emergency: "आपातकालीन सेवाएं",
    digitalLiteracy: "डिजिटल साक्षरता",
    notifications: "सूचनाएं",

    // Government Services
    panCard: "पैन कार्ड",
    aadhaar: "आधार",
    digiLocker: "डिजीलॉकर",
    umang: "उमंग",
    pmjay: "पीएम-जय",
    eHospital: "ई-अस्पताल",

    // Emergency Services
    police: "पुलिस (100)",
    fire: "दमकल (101)",
    ambulance: "एम्बुलेंस (102)",

    // Digital Literacy
    pmgdisha: "पीएमजीदिशा",
    digitalIndia: "डिजिटल इंडिया",
    basicComputer: "बुनियादी कंप्यूटर कौशल",
    internetSafety: "इंटरनेट सुरक्षा",

    // Notifications
    governmentSchemes: "सरकारी योजनाएं",
    localFestivals: "स्थानीय त्योहार",
    emergencyAlerts: "आपातकालीन अलर्ट",

    // Common
    currency: "₹",
    apply: "आवेदन करें",
    viewDetails: "विवरण देखें",
    download: "डाउनलोड",
    upload: "अपलोड",
    submit: "जमा करें",
    cancel: "रद्द करें",
    save: "सहेजें",
    edit: "संपादित करें",
    delete: "हटाएं",
    search: "खोजें",
    filter: "फिल्टर",
    sort: "क्रमबद्ध करें",
  },
  // Additional languages would be added here
}

export const indianStates = [
  { code: "MH", name: "Maharashtra", hindi: "महाराष्ट्र" },
  { code: "KA", name: "Karnataka", hindi: "कर्नाटक" },
  { code: "TN", name: "Tamil Nadu", hindi: "तमिल नाडु" },
  { code: "WB", name: "West Bengal", hindi: "पश्चिम बंगाल" },
  { code: "GJ", name: "Gujarat", hindi: "गुजरात" },
  { code: "RJ", name: "Rajasthan", hindi: "राजस्थान" },
  { code: "UP", name: "Uttar Pradesh", hindi: "उत्तर प्रदेश" },
  { code: "MP", name: "Madhya Pradesh", hindi: "मध्य प्रदेश" },
  { code: "BR", name: "Bihar", hindi: "बिहार" },
  { code: "OR", name: "Odisha", hindi: "ओडिशा" },
  { code: "KL", name: "Kerala", hindi: "केरल" },
  { code: "PB", name: "Punjab", hindi: "पंजाब" },
  { code: "HR", name: "Haryana", hindi: "हरियाणा" },
  { code: "DL", name: "Delhi", hindi: "दिल्ली" },
]

export const indianCities = [
  { name: "Mumbai", state: "MH", pincode: "400001" },
  { name: "Delhi", state: "DL", pincode: "110001" },
  { name: "Bangalore", state: "KA", pincode: "560001" },
  { name: "Chennai", state: "TN", pincode: "600001" },
  { name: "Kolkata", state: "WB", pincode: "700001" },
  { name: "Hyderabad", state: "TG", pincode: "500001" },
  { name: "Pune", state: "MH", pincode: "411001" },
  { name: "Ahmedabad", state: "GJ", pincode: "380001" },
  { name: "Jaipur", state: "RJ", pincode: "302001" },
  { name: "Lucknow", state: "UP", pincode: "226001" },
]

export const useTranslation = (language = "en") => {
  const t = (key: string): string => {
    const keys = key.split(".")
    let value: any = translations[language as keyof typeof translations] || translations.en

    for (const k of keys) {
      value = value?.[k]
    }

    return value || key
  }

  return { t }
}
