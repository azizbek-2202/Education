"use client"

import type React from "react"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ScrollToTop from "@/components/ScrollToTop"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, CheckCircle, AlertCircle } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { useFormValidation } from "@/hooks/use-form-validation"
import { contactFormSchema, type ContactFormData } from "@/lib/validations"

export default function ContactPage() {
    const { t } = useLanguage()
    const { errors, validate, clearError } = useFormValidation(contactFormSchema)
    const [formData, setFormData] = useState<ContactFormData>({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validate(formData)) {
            return
        }

        setIsSubmitting(true)

        // Simulate form submission
        await new Promise((resolve) => setTimeout(resolve, 2000))

        setIsSubmitting(false)
        setIsSubmitted(true)

        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false)
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            })
        }, 3000)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value,
        })
        // Clear error when user starts typing
        if (errors[name]) {
            clearError(name)
        }
    }

    const handleSelectChange = (value: string) => {
        setFormData({
            ...formData,
            subject: value,
        })
        if (errors.subject) {
            clearError("subject")
        }
    }

    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            details: ["info@educationagency.com", "support@educationagency.com"],
            color: "primary",
        },
        {
            icon: Phone,
            title: "Call Us",
            details: ["+1 (555) 123-4567", "Mon-Fri 9AM-6PM EST"],
            color: "accent",
        },
        {
            icon: MapPin,
            title: "Visit Us",
            details: ["123 Education Street", "Learning City, LC 12345"],
            color: "primary",
        },
        {
            icon: Clock,
            title: "Office Hours",
            details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM"],
            color: "accent",
        },
    ]

    const faqs = [
        {
            question: "How do I enroll in a course?",
            answer:
                "Simply browse our courses, click 'Enroll Now' on your chosen course, and follow the registration process.",
        },
        {
            question: "Do you offer certificates?",
            answer: "Yes, all our courses come with industry-recognized certificates upon successful completion.",
        },
        {
            question: "Can I get a refund?",
            answer: "We offer a 30-day money-back guarantee if you're not satisfied with your course.",
        },
        {
            question: "Are there any prerequisites?",
            answer: "Prerequisites vary by course. Check the course description for specific requirements.",
        },
    ]

    return (
        <div>
            <Navbar />

            {/* Header Section */}
            <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
                <div className="text-center space-y-4 mb-12">
                    <Badge variant="secondary" className="w-fit mx-auto">
                        📞 Contact Us
                    </Badge>
                    <h1 className="font-work-sans font-bold text-4xl lg:text-5xl text-foreground">Get in Touch</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Have questions about our courses? Need help with enrollment? Our team is here to support your learning
                        journey.
                    </p>
                </div>
            </section>
            <div className="min-h-screen container-base px-4">
                {/* Contact Information Cards */}
                <section className="py-16">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {contactInfo.map((info, index) => {
                            const Icon = info.icon
                            return (
                                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <div
                                            className={`w-12 h-12 ${info.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                                                } rounded-lg flex items-center justify-center mx-auto mb-4`}
                                        >
                                            <Icon className={`h-6 w-6 ${info.color === "primary" ? "text-primary" : "text-accent"}`} />
                                        </div>
                                        <CardTitle className="font-work-sans">{info.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {info.details.map((detail, idx) => (
                                            <p key={idx} className="text-muted-foreground text-sm">
                                                {detail}
                                            </p>
                                        ))}
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <Card className="hover:shadow-lg transition-shadow duration-300">
                                <CardHeader>
                                    <CardTitle className="font-work-sans flex items-center gap-2">
                                        <MessageCircle className="h-5 w-5" />
                                        Send us a Message
                                    </CardTitle>
                                    <CardDescription>Fill out the form below and we'll get back to you within 24 hours.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {isSubmitted ? (
                                        <div className="text-center py-8 space-y-4 animate-in fade-in duration-500">
                                            <CheckCircle className="h-16 w-16 text-accent mx-auto animate-in zoom-in duration-300" />
                                            <h3 className="font-work-sans font-semibold text-xl">Message Sent!</h3>
                                            <p className="text-muted-foreground">
                                                Thank you for contacting us. We'll get back to you within 24 hours.
                                            </p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="name">Full Name *</Label>
                                                    <Input
                                                        id="name"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        placeholder="Your full name"
                                                        required
                                                        disabled={isSubmitting}
                                                        className={errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
                                                    />
                                                    {errors.name && (
                                                        <div className="flex items-center gap-1 text-destructive text-sm animate-in slide-in-from-top-1 duration-200">
                                                            <AlertCircle className="h-3 w-3" />
                                                            {errors.name}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="email">Email Address *</Label>
                                                    <Input
                                                        id="email"
                                                        name="email"
                                                        type="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        placeholder="your.email@example.com"
                                                        required
                                                        disabled={isSubmitting}
                                                        className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
                                                    />
                                                    {errors.email && (
                                                        <div className="flex items-center gap-1 text-destructive text-sm animate-in slide-in-from-top-1 duration-200">
                                                            <AlertCircle className="h-3 w-3" />
                                                            {errors.email}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="phone">Phone Number</Label>
                                                    <Input
                                                        id="phone"
                                                        name="phone"
                                                        type="tel"
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        placeholder="+1 (555) 123-4567"
                                                        disabled={isSubmitting}
                                                        className={errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}
                                                    />
                                                    {errors.phone && (
                                                        <div className="flex items-center gap-1 text-destructive text-sm animate-in slide-in-from-top-1 duration-200">
                                                            <AlertCircle className="h-3 w-3" />
                                                            {errors.phone}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="subject">Subject *</Label>
                                                    <Select value={formData.subject} onValueChange={handleSelectChange} disabled={isSubmitting}>
                                                        <SelectTrigger className={errors.subject ? "border-destructive focus:ring-destructive" : ""}>
                                                            <SelectValue placeholder="Select a subject" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="general">General Inquiry</SelectItem>
                                                            <SelectItem value="enrollment">Course Enrollment</SelectItem>
                                                            <SelectItem value="technical">Technical Support</SelectItem>
                                                            <SelectItem value="partnership">Partnership</SelectItem>
                                                            <SelectItem value="feedback">Feedback</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    {errors.subject && (
                                                        <div className="flex items-center gap-1 text-destructive text-sm animate-in slide-in-from-top-1 duration-200">
                                                            <AlertCircle className="h-3 w-3" />
                                                            {errors.subject}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="message">Message *</Label>
                                                <Textarea
                                                    id="message"
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    placeholder="Tell us about your inquiry or how we can help you..."
                                                    rows={5}
                                                    required
                                                    disabled={isSubmitting}
                                                    className={errors.message ? "border-destructive focus-visible:ring-destructive resize-none h-32" : " resize-none h-32"}
                                                />
                                                {errors.message && (
                                                    <div className="flex items-center gap-1 text-destructive text-sm animate-in slide-in-from-top-1 duration-200">
                                                        <AlertCircle className="h-3 w-3" />
                                                        {errors.message}
                                                    </div>
                                                )}
                                            </div>

                                            <Button
                                                type="submit"
                                                size="lg"
                                                className="w-full gap-2 hover:scale-105 transition-transform duration-200"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                                        Sending...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="h-4 w-4" />
                                                        Send Message
                                                    </>
                                                )}
                                            </Button>
                                        </form>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Map and FAQ */}
                        <div className="space-y-8">
                            {/* Map Placeholder */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-work-sans">Our Location</CardTitle>
                                    <CardDescription>Visit us at our main campus in Learning City</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                                        <div className="text-center space-y-2">
                                            <MapPin className="h-8 w-8 text-muted-foreground mx-auto" />
                                            <p className="text-muted-foreground">Interactive Map</p>
                                            <p className="text-sm text-muted-foreground">123 Education Street, Learning City</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* FAQ Section */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-work-sans">Frequently Asked Questions</CardTitle>
                                    <CardDescription>Quick answers to common questions</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {faqs.map((faq, index) => (
                                        <div key={index} className="space-y-2">
                                            <h4 className="font-medium text-foreground">{faq.question}</h4>
                                            <p className="text-sm text-muted-foreground">{faq.answer}</p>
                                            {index < faqs.length - 1 && <div className="border-b"></div>}
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 bg-muted/30">
                    <div className="text-center space-y-6">
                        <h2 className="font-work-sans font-bold text-3xl text-foreground">Ready to Start Learning?</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Join thousands of students who have transformed their careers with our expert-led courses.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg">Browse Courses</Button>
                            <Button variant="outline" size="lg">
                                Schedule a Call
                            </Button>
                        </div>
                    </div>
                </section >
            </div >
            <Footer />
            <ScrollToTop />
        </div>
    )
}