"use client"

import type React from "react"
import { createContext, useContext } from "react"
import { useDarkMode } from "@/hooks/use-dark-mode"

interface DarkModeContextType {
  isDark: boolean
  isLoaded: boolean
  toggleDarkMode: () => void
  setDarkMode: (dark: boolean) => void
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined)

export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  const darkMode = useDarkMode()

  return <DarkModeContext.Provider value={darkMode}>{children}</DarkModeContext.Provider>
}

export function useDarkModeContext() {
  const context = useContext(DarkModeContext)
  if (context === undefined) {
    throw new Error("useDarkModeContext must be used within a DarkModeProvider")
  }
  return context
}
