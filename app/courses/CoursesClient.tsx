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
import { Star, Clock, Users, Search, Filter } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/hooks/use-language"

export default function CoursesPage() {
    const { t } = useLanguage()
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("all")
    const [selectedLevel, setSelectedLevel] = useState("all")

    const categories = [
        { value: "all", label: "All Categories" },
        { value: "web-development", label: "Web Development" },
        { value: "data-science", label: "Data Science" },
        { value: "design", label: "Design" },
        { value: "marketing", label: "Digital Marketing" },
        { value: "mobile", label: "Mobile Development" },
        { value: "business", label: "Business" },
    ]

    const levels = [
        { value: "all", label: "All Levels" },
        { value: "beginner", label: "Beginner" },
        { value: "intermediate", label: "Intermediate" },
        { value: "advanced", label: "Advanced" },
    ]

    const courses = [
        {
            id: 1,
            title: "Complete Web Development Bootcamp",
            description: "Master HTML, CSS, JavaScript, React, Node.js, and MongoDB in this comprehensive course",
            category: "web-development",
            level: "beginner",
            price: "$299",
            originalPrice: "$399",
            rating: 4.9,
            students: "12.5k",
            duration: "40 hours",
            instructor: "Dr. Sarah Johnson",
            image: "web development bootcamp with coding interface",
            bestseller: true,
        },
        {
            id: 2,
            title: "Data Science with Python",
            description: "Learn Python, pandas, NumPy, matplotlib, and machine learning fundamentals",
            category: "data-science",
            level: "intermediate",
            price: "$249",
            originalPrice: "$349",
            rating: 4.8,
            students: "8.3k",
            duration: "35 hours",
            instructor: "Prof. Michael Chen",
            image: "data science course with Python and charts",
            bestseller: false,
        },
        {
            id: 3,
            title: "UI/UX Design Masterclass",
            description: "Create stunning user interfaces and experiences with Figma, Adobe XD, and design principles",
            category: "design",
            level: "beginner",
            price: "$199",
            originalPrice: "$299",
            rating: 4.9,
            students: "6.7k",
            duration: "28 hours",
            instructor: "Emma Rodriguez",
            image: "UI UX design course with design tools and mockups",
            bestseller: true,
        },
        {
            id: 4,
            title: "Digital Marketing Strategy",
            description: "Master SEO, social media marketing, Google Ads, and content marketing strategies",
            category: "marketing",
            level: "beginner",
            price: "$179",
            originalPrice: "$249",
            rating: 4.7,
            students: "5.2k",
            duration: "25 hours",
            instructor: "David Kim",
            image: "digital marketing course with analytics and social media",
            bestseller: false,
        },
        {
            id: 5,
            title: "React Native Mobile Development",
            description: "Build cross-platform mobile apps for iOS and Android using React Native",
            category: "mobile",
            level: "intermediate",
            price: "$349",
            originalPrice: "$449",
            rating: 4.8,
            students: "4.1k",
            duration: "45 hours",
            instructor: "Alex Thompson",
            image: "mobile app development with React Native and smartphones",
            bestseller: false,
        },
        {
            id: 6,
            title: "Advanced Machine Learning",
            description: "Deep dive into neural networks, deep learning, and AI model deployment",
            category: "data-science",
            level: "advanced",
            price: "$399",
            originalPrice: "$499",
            rating: 4.9,
            students: "2.8k",
            duration: "50 hours",
            instructor: "Dr. Lisa Wang",
            image: "machine learning course with neural networks and AI",
            bestseller: false,
        },
        {
            id: 7,
            title: "Business Analytics & Intelligence",
            description: "Learn to analyze business data, create dashboards, and make data-driven decisions",
            category: "business",
            level: "intermediate",
            price: "$229",
            originalPrice: "$329",
            rating: 4.6,
            students: "3.5k",
            duration: "32 hours",
            instructor: "Robert Martinez",
            image: "business analytics with dashboards and charts",
            bestseller: false,
        },
        {
            id: 8,
            title: "Full-Stack JavaScript Development",
            description: "Build complete web applications using the MERN stack (MongoDB, Express, React, Node.js)",
            category: "web-development",
            level: "advanced",
            price: "$379",
            originalPrice: "$479",
            rating: 4.8,
            students: "7.2k",
            duration: "55 hours",
            instructor: "Jennifer Lee",
            image: "full stack development with MERN stack",
            bestseller: true,
        },
    ]

    const filteredCourses = courses.filter((course) => {
        const matchesSearch =
            course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = selectedCategory === "all" || course.category === selectedCategory
        const matchesLevel = selectedLevel === "all" || course.level === selectedLevel

        return matchesSearch && matchesCategory && matchesLevel
    })

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Header Section */}
            <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
                <div className="container-base px-4">
                    <div className="text-center space-y-4 mb-12">
                        <Badge variant="secondary" className="w-fit mx-auto">
                            📚 All Courses
                        </Badge>
                        <h1 className="font-work-sans font-bold text-4xl lg:text-5xl text-foreground">
                            Explore Our Course Library
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Choose from hundreds of courses taught by industry experts. Start your learning journey today.
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-4 mb-8">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                <Input
                                    placeholder="Search courses..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                <SelectTrigger className="w-full md:w-48">
                                    <Filter className="h-4 w-4 mr-2" />
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem key={category.value} value={category.value}>
                                            {category.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                                <SelectTrigger className="w-full md:w-48">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {levels.map((level) => (
                                        <SelectItem key={level.value} value={level.value}>
                                            {level.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="text-center text-muted-foreground">
                            Showing {filteredCourses.length} of {courses.length} courses
                        </div>
                    </div>
                </div>
            </section>

            {/* Courses Grid */}
            <section className="py-16">
                <div className="container-base px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCourses.map((course) => (
                            <Card
                                key={course.id}
                                className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 group"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={`/abstract-geometric-shapes.png?height=200&width=400&query=${course.image}`}
                                        alt={course.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {course.bestseller && (
                                        <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground animate-pulse">
                                            Bestseller
                                        </Badge>
                                    )}
                                </div>
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between mb-2">
                                        <Badge variant="secondary" className="text-xs">
                                            {categories.find((cat) => cat.value === course.category)?.label}
                                        </Badge>
                                        <Badge variant="outline" className="text-xs">
                                            {levels.find((level) => level.value === course.level)?.label}
                                        </Badge>
                                    </div>
                                    <CardTitle className="font-work-sans text-lg leading-tight">{course.title}</CardTitle>
                                    <CardDescription className="text-sm line-clamp-2">{course.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-4 w-4" />
                                            <span>{course.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users className="h-4 w-4" />
                                            <span>{course.students}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-1">
                                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                            <span className="text-sm font-medium">{course.rating}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg font-bold text-primary">{course.price}</span>
                                                <span className="text-sm text-muted-foreground line-through">{course.originalPrice}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-xs text-muted-foreground">by {course.instructor}</div>

                                    <Button className="w-full hover:scale-105 transition-transform duration-200">Enroll Now</Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {filteredCourses.length === 0 && (
                        <div className="text-center py-16">
                            <div className="text-muted-foreground text-lg mb-4">No courses found matching your criteria</div>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearchTerm("")
                                    setSelectedCategory("all")
                                    setSelectedLevel("all")
                                }}
                            >
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
            <ScrollToTop />
        </div>
    )
}
