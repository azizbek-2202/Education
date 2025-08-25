"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/hooks/use-language"

export default function About() {
  const { t } = useLanguage()

  const achievements = [
    "10+ years of educational excellence",
    "50,000+ successful graduates",
    "Industry partnerships with top companies",
    "24/7 student support and mentorship",
  ]

  const stats = [
    { number: "98%", label: "Student Satisfaction" },
    { number: "85%", label: "Job Placement Rate" },
    { number: "50+", label: "Countries Served" },
    { number: "24/7", label: "Support Available" },
  ]

  return (
    <section className="py-20">
      <div className="container-base px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                🏢 About Our Agency
              </Badge>
              <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">
                Transforming Lives Through Quality Education
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                For over a decade, we've been at the forefront of online education, helping students worldwide achieve
                their career goals through innovative learning experiences and expert instruction.
              </p>
            </div>

            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{achievement}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="font-work-sans font-bold text-2xl text-primary">{stat.number}</div>
                    <div className="text-muted-foreground text-sm">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button size="lg" className="gap-2">
              Learn More About Us
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <Image
                src="/modern-education-team-working-together.png"
                alt="Education team working together"
                width={500}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-full h-full bg-accent/10 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
