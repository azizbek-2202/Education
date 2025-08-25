"use client"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollToTop from "@/components/ScrollToTop"
import AnimatedCounter from "@/components/AnimatedCounter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight, Users, BookOpen, Award, Globe, Target, Heart } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/hooks/use-language"

export default function AboutPage() {
    const { t } = useLanguage()

    const stats = [
        { number: 50000, label: "Students Graduated", icon: Users, suffix: "+" },
        { number: 500, label: "Courses Available", icon: BookOpen, suffix: "+" },
        { number: 98, label: "Student Satisfaction", icon: Award, suffix: "%" },
        { number: 50, label: "Countries Served", icon: Globe, suffix: "+" },
    ]

    const timeline = [
        {
            year: "2014",
            title: "Foundation",
            description: "Education Agency was founded with a mission to make quality education accessible to everyone.",
        },
        {
            year: "2016",
            title: "First 1,000 Students",
            description: "Reached our first milestone of 1,000 students across 10 different courses.",
        },
        {
            year: "2018",
            title: "Global Expansion",
            description: "Expanded internationally, serving students in over 25 countries worldwide.",
        },
        {
            year: "2020",
            title: "Digital Transformation",
            description: "Fully embraced online learning with interactive platforms and virtual classrooms.",
        },
        {
            year: "2022",
            title: "Industry Partnerships",
            description: "Formed partnerships with leading tech companies for job placement programs.",
        },
        {
            year: "2024",
            title: "50,000 Graduates",
            description: "Celebrated 50,000 successful graduates with 85% job placement rate.",
        },
    ]

    const values = [
        {
            icon: Target,
            title: "Excellence",
            description: "We strive for excellence in everything we do, from course content to student support.",
        },
        {
            icon: Heart,
            title: "Passion",
            description: "Our passion for education drives us to create engaging and transformative learning experiences.",
        },
        {
            icon: Users,
            title: "Community",
            description: "We believe in building a supportive community where students and instructors thrive together.",
        },
        {
            icon: Globe,
            title: "Accessibility",
            description: "Quality education should be accessible to everyone, regardless of location or background.",
        },
    ]

    const team = [
        {
            name: "John Smith",
            role: "CEO & Founder",
            bio: "Former education executive with 20+ years of experience in online learning platforms.",
            image: "professional CEO with business background",
        },
        {
            name: "Maria Garcia",
            role: "Chief Academic Officer",
            bio: "PhD in Education Technology, former university dean with expertise in curriculum development.",
            image: "professional academic officer with education background",
        },
        {
            name: "David Chen",
            role: "CTO",
            bio: "Tech leader with experience building scalable learning platforms at major tech companies.",
            image: "professional CTO with technology background",
        },
        {
            name: "Sarah Williams",
            role: "Head of Student Success",
            bio: "Dedicated to student outcomes with 15+ years in educational support and career counseling.",
            image: "professional student success manager",
        },
    ]

    const achievements = [
        "Recognized as 'Best Online Education Platform' 2023",
        "Featured in TechCrunch and Forbes for innovation in education",
        "Partnership with 50+ Fortune 500 companies for job placement",
        "ISO 9001 certified for quality management systems",
        "Winner of the Global Education Excellence Award",
        "Accredited by leading educational institutions worldwide",
    ]

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Header Section */}
            <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
                <div className="container-base px-4">
                    <div className="text-center space-y-4 mb-12">
                        <Badge variant="secondary" className="w-fit mx-auto">
                            🏢 About Us
                        </Badge>
                        <h1 className="font-work-sans font-bold text-4xl lg:text-5xl text-foreground">Our Story</h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            For over a decade, we've been transforming lives through quality education, helping students worldwide
                            achieve their career goals.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16">
                <div className="container-base px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon
                            return (
                                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                            <Icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <CardTitle className="font-work-sans text-3xl text-primary">
                                            <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                                        </CardTitle>
                                        <CardDescription className="font-medium">{stat.label}</CardDescription>
                                    </CardHeader>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-16 bg-muted/30">
                <div className="container-base px-4">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <Badge variant="secondary" className="w-fit">
                                    🎯 Our Mission
                                </Badge>
                                <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">
                                    Empowering Learners Worldwide
                                </h2>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    Our mission is to democratize access to quality education by providing world-class online courses
                                    taught by industry experts. We believe that everyone deserves the opportunity to learn, grow, and
                                    achieve their professional goals.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <Badge variant="secondary" className="w-fit">
                                    👁️ Our Vision
                                </Badge>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    To become the world's leading platform for professional education, where millions of learners can
                                    access cutting-edge skills training and transform their careers through innovative learning
                                    experiences.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {values.map((value, index) => {
                                    const Icon = value.icon
                                    return (
                                        <div key={index} className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Icon className="h-5 w-5 text-primary" />
                                                <h3 className="font-work-sans font-semibold">{value.title}</h3>
                                            </div>
                                            <p className="text-muted-foreground text-sm">{value.description}</p>
                                        </div>
                                    )
                                })}
                            </div>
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
                            <div className="absolute -bottom-4 -right-4 w-full h-full bg-accent/10 rounded-2xl -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center space-y-4 mb-16">
                        <Badge variant="secondary" className="w-fit mx-auto">
                            📅 Our Journey
                        </Badge>
                        <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">A Decade of Growth</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            From a small startup to a global education platform, here's how we've evolved over the years.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="space-y-8">
                            {timeline.map((item, index) => (
                                <div key={index} className="flex gap-6 items-start">
                                    <div className="flex-shrink-0">
                                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                                            {item.year.slice(-2)}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3">
                                            <h3 className="font-work-sans font-bold text-xl text-foreground">{item.year}</h3>
                                            <Badge variant="outline">{item.title}</Badge>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center space-y-4 mb-16">
                        <Badge variant="secondary" className="w-fit mx-auto">
                            👥 Leadership Team
                        </Badge>
                        <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">Meet Our Leaders</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Our experienced leadership team is dedicated to advancing education and student success.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="relative w-20 h-20 mx-auto mb-4">
                                        <Image
                                            src={`/abstract-geometric-shapes.png?height=80&width=80&query=${member.image}`}
                                            alt={member.name}
                                            fill
                                            className="object-cover rounded-full"
                                        />
                                    </div>
                                    <CardTitle className="font-work-sans">{member.name}</CardTitle>
                                    <CardDescription className="font-medium text-primary">{member.role}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground text-sm">{member.bio}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="py-16">
                <div className="container-base px-4">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <Badge variant="secondary" className="w-fit">
                                    🏆 Our Achievements
                                </Badge>
                                <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">Recognition & Awards</h2>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    We're proud of the recognition we've received for our commitment to educational excellence and
                                    innovation.
                                </p>
                            </div>

                            <div className="space-y-4">
                                {achievements.map((achievement, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                                        <span className="text-foreground">{achievement}</span>
                                    </div>
                                ))}
                            </div>

                            <Button size="lg" className="gap-2">
                                Join Our Community
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="relative">
                            <div className="relative z-10">
                                <Image
                                    src="/education-awards-and-achievements.png"
                                    alt="Education awards and achievements"
                                    width={500}
                                    height={600}
                                    className="rounded-2xl shadow-2xl"
                                />
                            </div>
                            <div className="absolute -top-4 -left-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
                <div className="container mx-auto px-4">
                    <div className="text-center space-y-6">
                        <h2 className="font-work-sans font-bold text-3xl lg:text-4xl text-foreground">
                            Ready to Transform Your Career?
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Join thousands of successful graduates who have advanced their careers with our expert-led courses.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg">Explore Courses</Button>
                            <Button variant="outline" size="lg">
                                Contact Us
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <ScrollToTop />
        </div>
    )
}
