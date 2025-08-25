"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Award, Globe } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

export default function Features() {
  const { t } = useLanguage()

  const features = [
    {
      icon: BookOpen,
      title: t("features.onlineCourses.title"),
      description: t("features.onlineCourses.description"),
      color: "primary",
    },
    {
      icon: Users,
      title: t("features.expertTeachers.title"),
      description: t("features.expertTeachers.description"),
      color: "accent",
    },
    {
      icon: Globe,
      title: t("features.hugeLibrary.title"),
      description: t("features.hugeLibrary.description"),
      color: "primary",
    },
    {
      icon: Award,
      title: t("features.certifications.title"),
      description: t("features.certifications.description"),
      color: "accent",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container-base px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            ✨ {t("features.badge")}
          </Badge>
          <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">{t("features.title")}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t("features.description")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div
                    className={`w-12 h-12 ${
                      feature.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                    } rounded-lg flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className={`h-6 w-6 ${feature.color === "primary" ? "text-primary" : "text-accent"}`} />
                  </div>
                  <CardTitle className="font-work-sans">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
