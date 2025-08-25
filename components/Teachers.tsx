"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Users } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/hooks/use-language"

export default function Teachers() {
  const { t } = useLanguage()

  const teachers = [
    {
      name: "Dr. Sarah Johnson",
      subject: "Web Development",
      bio: "Full-stack developer with 10+ years at Google and Microsoft",
      rating: 4.9,
      students: "5.2k",
      location: "San Francisco, CA",
      image: "professional female teacher with laptop",
    },
    {
      name: "Prof. Michael Chen",
      subject: "Data Science",
      bio: "Former Netflix data scientist, PhD in Machine Learning",
      rating: 4.8,
      students: "3.8k",
      location: "Seattle, WA",
      image: "professional male teacher with data charts",
    },
    {
      name: "Emma Rodriguez",
      subject: "UI/UX Design",
      bio: "Lead designer at Airbnb, specializing in user experience",
      rating: 4.9,
      students: "4.1k",
      location: "New York, NY",
      image: "professional female designer with design tools",
    },
    {
      name: "David Kim",
      subject: "Digital Marketing",
      bio: "Marketing director with expertise in growth strategies",
      rating: 4.7,
      students: "2.9k",
      location: "Austin, TX",
      image: "professional male marketer with analytics",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container-base px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="w-fit mx-auto">
            👨‍🏫 Meet Our Teachers
          </Badge>
          <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">Learn from Industry Experts</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our instructors are seasoned professionals with real-world experience from top companies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <Image
                    src={`/abstract-geometric-shapes.png?height=80&width=80&query=${teacher.image}`}
                    alt={teacher.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <CardTitle className="font-work-sans">{teacher.name}</CardTitle>
                <CardDescription className="font-medium text-primary">{teacher.subject}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{teacher.bio}</p>

                <div className="flex items-center justify-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{teacher.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{teacher.students}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{teacher.location}</span>
                </div>

                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  View Profile
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Teachers
          </Button>
        </div>
      </div>
    </section>
  )
}
