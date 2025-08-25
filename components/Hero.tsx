"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/hooks/use-language"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32">
      <div className="container-base px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                🎓 {t("hero.badge")}
              </Badge>
              <h1 className="font-work-sans font-bold text-4xl lg:text-6xl text-foreground leading-tight">
                {t("hero.title")} <span className="text-primary">{t("hero.titleHighlight")}</span> {t("hero.titleEnd")}
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">{t("hero.description")}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                {t("hero.getStarted")}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                <Play className="h-4 w-4" />
                {t("hero.watchDemo")}
              </Button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <div className="font-work-sans font-bold text-2xl text-foreground">10K+</div>
                <div className="text-muted-foreground text-sm">{t("hero.stats.students")}</div>
              </div>
              <div className="text-center">
                <div className="font-work-sans font-bold text-2xl text-foreground">500+</div>
                <div className="text-muted-foreground text-sm">{t("hero.stats.courses")}</div>
              </div>
              <div className="text-center">
                <div className="font-work-sans font-bold text-2xl text-foreground">50+</div>
                <div className="text-muted-foreground text-sm">{t("hero.stats.teachers")}</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10">
              <Image
                src="/modern-education-hero-image-with-students-learning.png"
                alt="Students learning online"
                width={500}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
