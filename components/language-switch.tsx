"use client"

import { Languages } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en")
  }

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-gray-300 hover:border-indigo-300 hover:bg-indigo-50 transition-colors duration-200"
      aria-label="Switch language"
    >
      <Languages className="h-4 w-4 text-gray-600" />
      <span className="text-sm font-medium text-gray-700">{language === "en" ? "العربية" : "English"}</span>
    </button>
  )
}
