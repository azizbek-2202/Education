"use client"

import { useTranslation } from "react-i18next"
import { useEffect, useState } from "react"

export function useLanguage() {
  const { i18n, t } = useTranslation()
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language)

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem("language")
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage)
      setCurrentLanguage(savedLanguage)
    }
  }, [i18n])

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language)
    setCurrentLanguage(language)
    localStorage.setItem("language", language)
  }

  const getLanguageLabel = (lang: string) => {
    const labels: Record<string, string> = {
      en: "EN",
      uz: "UZ",
      ru: "RU",
    }
    return labels[lang] || lang.toUpperCase()
  }

  return {
    currentLanguage,
    changeLanguage,
    getLanguageLabel,
    t,
  }
}
