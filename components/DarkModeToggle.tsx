"use client"

import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useDarkModeContext } from "@/components/DarkModeProvider"

export default function DarkModeToggle() {
  const { isDark, isLoaded, toggleDarkMode } = useDarkModeContext()

  // Prevent hydration mismatch by not rendering until loaded
  if (!isLoaded) {
    return <Button variant="ghost" size="sm" className="w-9 px-0" disabled />
  }

  return (
    <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="w-9 px-0">
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="sr-only">{isDark ? "Switch to light mode" : "Switch to dark mode"}</span>
    </Button>
  )
}
