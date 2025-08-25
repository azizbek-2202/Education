"use client"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollToTop from "@/components/ScrollToTop"
import Hero from "@/components/Hero"
import Features from "@/components/Features"
import Courses from "@/components/Courses"
import Teachers from "@/components/Teachers"
import About from "@/components/About"
import ContactForm from "@/components/ContactForm"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Courses />
      <Teachers />
      <About />
      <ContactForm />
      <Footer />
      <ScrollToTop />
    </div>
  )
}
