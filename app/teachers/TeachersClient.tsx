"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollToTop from "@/components/ScrollToTop"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, Users, Search, Filter, Linkedin, Twitter, Github, Globe } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/hooks/use-language"

export default function TeachersPage() {
    const { t } = useLanguage()
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedSubject, setSelectedSubject] = useState("all")

    const subjects = [
        { value: "all", label: "All Subjects" },
        { value: "web-development", label: "Web Development" },
        { value: "data-science", label: "Data Science" },
        { value: "design", label: "UI/UX Design" },
        { value: "marketing", label: "Digital Marketing" },
        { value: "mobile", label: "Mobile Development" },
        { value: "business", label: "Business" },
    ]

    const teachers = [
        {
            id: 1,
            name: "Dr. Sarah Johnson",
            title: "Senior Full-Stack Developer",
            subject: "web-development",
            bio: "Former Google and Microsoft engineer with 10+ years of experience in web development. Specializes in React, Node.js, and cloud architecture.",
            rating: 4.9,
            students: "12.5k",
            courses: 8,
            location: "San Francisco, CA",
            image: "professional female developer with laptop and code",
            experience: "10+ years",
            company: "Ex-Google, Ex-Microsoft",
            social: {
                linkedin: "https://linkedin.com/in/sarahjohnson",
                twitter: "https://twitter.com/sarahdev",
                github: "https://github.com/sarahjohnson",
                website: "https://sarahjohnson.dev",
            },
            expertise: ["React", "Node.js", "TypeScript", "AWS", "MongoDB"],
        },
        {
            id: 2,
            name: "Prof. Michael Chen",
            title: "Data Science Director",
            subject: "data-science",
            bio: "PhD in Machine Learning from Stanford. Former Netflix data scientist who led recommendation algorithm improvements. Published 50+ research papers.",
            rating: 4.8,
            students: "9.2k",
            courses: 6,
            location: "Seattle, WA",
            image: "professional male data scientist with charts and analytics",
            experience: "12+ years",
            company: "Ex-Netflix, Stanford PhD",
            social: {
                linkedin: "https://linkedin.com/in/michaelchen",
                twitter: "https://twitter.com/chendata",
                website: "https://michaelchen.ai",
            },
            expertise: ["Python", "Machine Learning", "TensorFlow", "Statistics", "Big Data"],
        },
        {
            id: 3,
            name: "Emma Rodriguez",
            title: "Lead UX Designer",
            subject: "design",
            bio: "Award-winning designer with 8 years at Airbnb. Led design for products used by millions. Expert in user research and design systems.",
            rating: 4.9,
            students: "7.8k",
            courses: 5,
            location: "New York, NY",
            image: "professional female designer with design tools and mockups",
            experience: "8+ years",
            company: "Ex-Airbnb, Design Awards Winner",
            social: {
                linkedin: "https://linkedin.com/in/emmarodriguez",
                twitter: "https://twitter.com/emmadesigns",
                website: "https://emmarodriguez.design",
            },
            expertise: ["Figma", "User Research", "Design Systems", "Prototyping", "Adobe Creative Suite"],
        },
        {
            id: 4,
            name: "David Kim",
            title: "Growth Marketing Director",
            subject: "marketing",
            bio: "Built marketing teams at 3 unicorn startups. Expert in growth hacking, SEO, and performance marketing with $50M+ ad spend managed.",
            rating: 4.7,
            students: "6.1k",
            courses: 4,
            location: "Austin, TX",
            image: "professional male marketer with analytics dashboard",
            experience: "9+ years",
            company: "Ex-Uber, Ex-Stripe",
            social: {
                linkedin: "https://linkedin.com/in/davidkim",
                twitter: "https://twitter.com/davidgrowth",
                website: "https://davidkim.marketing",
            },
            expertise: ["SEO", "Google Ads", "Facebook Ads", "Growth Hacking", "Analytics"],
        },
        {
            id: 5,
            name: "Alex Thompson",
            title: "Mobile Engineering Lead",
            subject: "mobile",
            bio: "React Native core contributor and mobile development expert. Built apps with 10M+ downloads. Specializes in cross-platform development.",
            rating: 4.8,
            students: "5.3k",
            courses: 7,
            location: "Toronto, Canada",
            image: "professional mobile developer with smartphones and code",
            experience: "7+ years",
            company: "React Native Contributor",
            social: {
                linkedin: "https://linkedin.com/in/alexthompson",
                twitter: "https://twitter.com/alexmobile",
                github: "https://github.com/alexthompson",
            },
            expertise: ["React Native", "iOS", "Android", "Flutter", "JavaScript"],
        },
        {
            id: 6,
            name: "Dr. Lisa Wang",
            title: "AI Research Scientist",
            subject: "data-science",
            bio: "PhD in Computer Science from MIT. Former OpenAI researcher working on large language models. Published breakthrough papers in NLP and computer vision.",
            rating: 4.9,
            students: "4.2k",
            courses: 3,
            location: "Boston, MA",
            image: "professional female AI researcher with neural network diagrams",
            experience: "6+ years",
            company: "Ex-OpenAI, MIT PhD",
            social: {
                linkedin: "https://linkedin.com/in/lisawang",
                twitter: "https://twitter.com/lisaai",
                website: "https://lisawang.ai",
            },
            expertise: ["Deep Learning", "NLP", "Computer Vision", "PyTorch", "Research"],
        },
        {
            id: 7,
            name: "Robert Martinez",
            title: "Business Intelligence Director",
            subject: "business",
            bio: "15+ years in business analytics and intelligence. Helped Fortune 500 companies make data-driven decisions. Expert in Tableau, Power BI, and SQL.",
            rating: 4.6,
            students: "3.8k",
            courses: 5,
            location: "Chicago, IL",
            image: "professional male business analyst with dashboards",
            experience: "15+ years",
            company: "Fortune 500 Consultant",
            social: {
                linkedin: "https://linkedin.com/in/robertmartinez",
                website: "https://robertmartinez.consulting",
            },
            expertise: ["Tableau", "Power BI", "SQL", "Business Strategy", "Data Visualization"],
        },
        {
            id: 8,
            name: "Jennifer Lee",
            title: "Full-Stack Architect",
            subject: "web-development",
            bio: "Principal engineer with expertise in scalable web applications. Built systems handling millions of users. Passionate about clean code and architecture.",
            rating: 4.8,
            students: "8.7k",
            courses: 6,
            location: "San Diego, CA",
            image: "professional female software architect with system diagrams",
            experience: "11+ years",
            company: "Principal Engineer",
            social: {
                linkedin: "https://linkedin.com/in/jenniferlee",
                twitter: "https://twitter.com/jencode",
                github: "https://github.com/jenniferlee",
            },
            expertise: ["System Design", "Microservices", "Docker", "Kubernetes", "GraphQL"],
        },
    ]

    const filteredTeachers = teachers.filter((teacher) => {
        const matchesSearch =
            teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.expertise.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase()))
        const matchesSubject = selectedSubject === "all" || teacher.subject === selectedSubject

        return matchesSearch && matchesSubject
    })

    return (
        <div>
            <Navbar />
            <div className="min-h-screen container-base">
                {/* Header Section */}
                <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
                    <div className="text-center space-y-4 mb-12">
                        <Badge variant="secondary" className="w-fit mx-auto">
                            👨‍🏫 Our Teachers
                        </Badge>
                        <h1 className="font-work-sans font-bold text-4xl lg:text-5xl text-foreground">
                            Learn from Industry Experts
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Our instructors are seasoned professionals from top companies with real-world experience and proven track
                            records.
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="max-w-2xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-4 mb-8">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                <Input
                                    placeholder="Search teachers by name, skills, or expertise..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                                <SelectTrigger className="w-full md:w-48">
                                    <Filter className="h-4 w-4 mr-2" />
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {subjects.map((subject) => (
                                        <SelectItem key={subject.value} value={subject.value}>
                                            {subject.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="text-center text-muted-foreground">
                            Showing {filteredTeachers.length} of {teachers.length} teachers
                        </div>
                    </div>
                </section>

                {/* Teachers Grid */}
                <section className="py-16">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredTeachers.map((teacher) => (
                            <Card key={teacher.id} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
                                <CardHeader className="text-center">
                                    <div className="relative w-24 h-24 mx-auto mb-4">
                                        <Image
                                            src={`/abstract-geometric-shapes.png?height=96&width=96&query=${teacher.image}`}
                                            alt={teacher.name}
                                            fill
                                            className="object-cover rounded-full"
                                        />
                                    </div>
                                    <CardTitle className="font-work-sans">{teacher.name}</CardTitle>
                                    <CardDescription className="font-medium text-primary">{teacher.title}</CardDescription>
                                    <Badge variant="secondary" className="w-fit mx-auto">
                                        {subjects.find((sub) => sub.value === teacher.subject)?.label}
                                    </Badge>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-muted-foreground text-sm leading-relaxed">{teacher.bio}</p>

                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-1">
                                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                            <span className="font-medium">{teacher.rating}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-muted-foreground">{teacher.students} students</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <span>{teacher.courses} courses</span>
                                        <span>{teacher.experience}</span>
                                    </div>

                                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                        <MapPin className="h-4 w-4" />
                                        <span>{teacher.location}</span>
                                    </div>

                                    <div className="text-xs text-muted-foreground">{teacher.company}</div>

                                    {/* Skills */}
                                    <div className="flex flex-wrap gap-1">
                                        {teacher.expertise.slice(0, 3).map((skill, index) => (
                                            <Badge key={index} variant="outline" className="text-xs">
                                                {skill}
                                            </Badge>
                                        ))}
                                        {teacher.expertise.length > 3 && (
                                            <Badge variant="outline" className="text-xs">
                                                +{teacher.expertise.length - 3} more
                                            </Badge>
                                        )}
                                    </div>

                                    {/* Social Links */}
                                    <div className="flex items-center justify-center gap-3 pt-2">
                                        {teacher.social.linkedin && (
                                            <Link
                                                href={teacher.social.linkedin}
                                                className="text-muted-foreground hover:text-primary transition-colors"
                                            >
                                                <Linkedin className="h-4 w-4" />
                                            </Link>
                                        )}
                                        {teacher.social.twitter && (
                                            <Link
                                                href={teacher.social.twitter}
                                                className="text-muted-foreground hover:text-primary transition-colors"
                                            >
                                                <Twitter className="h-4 w-4" />
                                            </Link>
                                        )}
                                        {teacher.social.github && (
                                            <Link
                                                href={teacher.social.github}
                                                className="text-muted-foreground hover:text-primary transition-colors"
                                            >
                                                <Github className="h-4 w-4" />
                                            </Link>
                                        )}
                                        {teacher.social.website && (
                                            <Link
                                                href={teacher.social.website}
                                                className="text-muted-foreground hover:text-primary transition-colors"
                                            >
                                                <Globe className="h-4 w-4" />
                                            </Link>
                                        )}
                                    </div>

                                    <Button className="w-full hover:scale-105 transition-transform duration-200">View Profile</Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {filteredTeachers.length === 0 && (
                        <div className="text-center py-16">
                            <div className="text-muted-foreground text-lg mb-4">No teachers found matching your criteria</div>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearchTerm("")
                                    setSelectedSubject("all")
                                }}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </section>
            </div>
            <Footer />
            <ScrollToTop />
        </div>
    )
}
