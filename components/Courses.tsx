"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/hooks/use-language"
import { useRef } from "react"

// Simple carousel implementation without external dependencies
export default function Courses() {
  const { t } = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)

  const courses = [
    {
      title: t("courses.webDev.title"),
      description: t("courses.webDev.description"),
      price: "$299",
      rating: 4.9,
      students: "2.1k",
      image: "web development course with coding interface",
    },
    {
      title: t("courses.dataScience.title"),
      description: t("courses.dataScience.description"),
      price: "$249",
      rating: 4.8,
      students: "1.8k",
      image: "data science course with charts and graphs",
    },
    {
      title: t("courses.uiux.title"),
      description: t("courses.uiux.description"),
      price: "$199",
      rating: 4.9,
      students: "1.5k",
      image: "UI UX design course with design tools",
    },
    {
      title: "Digital Marketing Mastery",
      description: "Learn SEO, social media marketing, and digital advertising strategies",
      price: "$179",
      rating: 4.7,
      students: "1.2k",
      image: "digital marketing course with analytics dashboard",
    },
    {
      title: "Mobile App Development",
      description: "Build native iOS and Android apps with React Native",
      price: "$349",
      rating: 4.8,
      students: "980",
      image: "mobile app development course with smartphone interface",
    },
  ]

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" })
    }
  }

  return (
    <section className="py-20">
      <div className="container-base px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            📚 {t("courses.badge")}
          </Badge>
          <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">{t("courses.title")}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{t("courses.description")}</p>
        </div>

        {/* Course Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {courses.map((course, index) => (
              <Card key={index} className="flex-shrink-0 w-80 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={`/abstract-geometric-shapes.png?height=200&width=400&query=${course.image}`}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{course.price}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{course.rating}</span>
                      <span className="text-sm text-muted-foreground">({course.students})</span>
                    </div>
                  </div>
                  <CardTitle className="font-work-sans">{course.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{course.description}</CardDescription>
                  <Button className="w-full">{t("courses.enrollNow")}</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="sm"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background shadow-lg"
            onClick={scrollLeft}
          >
            ←
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background shadow-lg"
            onClick={scrollRight}
          >
            →
          </Button>
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            {t("courses.viewAll")}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
