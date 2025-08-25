"use client"

import type React from "react"

import { useEffect } from "react"
import "../i18n"

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize i18n on client side
  }, [])

  return <>{children}</>
}
