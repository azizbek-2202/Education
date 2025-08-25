import type React from "react"
import type { Metadata } from "next"
import { Inter, Work_Sans } from "next/font/google"
import "./globals.css"
import LanguageProvider from "@/components/LanguageProvider"
import { DarkModeProvider } from "@/components/DarkModeProvider"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-work-sans",
})

export const metadata: Metadata = {
  title: {
    default: "Education Agency - Learn with the Best Teachers Worldwide",
    template: "%s | Education Agency",
  },
  description:
    "Transform your career with our expert-led online courses. Learn web development, data science, design, and more from industry professionals.",
  keywords: "online education, courses, learning, web development, data science, design, programming, certification",
  authors: [{ name: "Education Agency" }],
  creator: "Education Agency",
  publisher: "Education Agency",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://educationagency.com",
    title: "Education Agency - Learn with the Best Teachers Worldwide",
    description: "Transform your career with our expert-led online courses. Learn from industry professionals.",
    siteName: "Education Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "Education Agency - Learn with the Best Teachers Worldwide",
    description: "Transform your career with our expert-led online courses. Learn from industry professionals.",
    creator: "@educationagency",
  },
  verification: {
    google: "google-site-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${workSans.variable} antialiased`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <DarkModeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </DarkModeProvider>
      </body>
    </html>
  )
}
