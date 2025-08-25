"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container-base px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">E</span>
              </div>
              <span className="font-work-sans font-bold text-xl">Education Agency</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">{t("footer.description")}</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-work-sans font-semibold text-foreground">{t("footer.quickLinks")}</h3>
            <div className="space-y-2">
              <Link
                href="/courses"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                {t("footer.allCourses")}
              </Link>
              <Link
                href="/teachers"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                {t("footer.ourTeachers")}
              </Link>
              <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t("nav.about")}
              </Link>
              <Link
                href="/contact"
                className="block text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                {t("nav.contact")}
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-work-sans font-semibold text-foreground">{t("footer.categories")}</h3>
            <div className="space-y-2">
              <Link href="#" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t("footer.webDevelopment")}
              </Link>
              <Link href="#" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t("footer.dataScience")}
              </Link>
              <Link href="#" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t("footer.design")}
              </Link>
              <Link href="#" className="block text-muted-foreground hover:text-primary transition-colors text-sm">
                {t("footer.business")}
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-work-sans font-semibold text-foreground">{t("footer.contactInfo")}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">info@educationagency.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">123 Education St, Learning City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  )
}
