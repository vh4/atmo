"use client"

import { useRef, useLayoutEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Mail, MessageCircle, Phone, MapPin, ArrowUpRight, Instagram, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

gsap.registerPlugin(ScrollTrigger)

export function ContactFooter() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const ctaRef = useRef<HTMLDivElement>(null)
    const footerRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // CTA animation
            gsap.from(ctaRef.current?.children || [], {
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ctaRef.current,
                    start: "top 85%",
                },
            })

            // Footer animation
            gsap.from(footerRef.current?.children || [], {
                y: 40,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 90%",
                },
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <footer ref={sectionRef} className="relative bg-gradient-to-b from-white to-secondary/30 pt-16 md:pt-24 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-primary/5 blur-3xl rounded-full pointer-events-none" />

            <div className="container max-w-6xl mx-auto px-4 relative z-10">

                {/* CTA Section */}
                <div
                    ref={ctaRef}
                    className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-primary via-blue-500 to-primary p-6 sm:p-10 md:p-16 text-center mb-12 sm:mb-16 md:mb-24 shadow-2xl shadow-primary/20"
                >
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-32 sm:w-64 h-32 sm:h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-32 sm:w-64 h-32 sm:h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

                    <h2 className="relative z-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 md:mb-6 text-white">
                        Ready to Build the Future?
                    </h2>
                    <p className="relative z-10 text-white/80 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                        Konsultasikan kebutuhan sistem Anda langsung dengan tim expert kami.
                        Dari ide hingga eksekusi, kami siap membantu.
                    </p>

                    <div className="relative z-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2 sm:px-0">
                        <a href="https://wa.me/628985379396" target="_blank" rel="noopener noreferrer">
                            <Button
                                size="lg"
                                className="w-full h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base rounded-full bg-white text-primary hover:bg-white/90 hover:scale-105 shadow-lg transition-all duration-300"
                            >
                                <MessageCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Chat via WhatsApp
                            </Button>
                        </a>
                        <a href="mailto:fathoniwasesojati@gmail.com">
                            <Button
                                size="lg"
                                variant="outline"
                                className="w-full h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base rounded-full border-2 border-white/50 bg-transparent text-white hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
                            >
                                <Mail className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Send us an Email
                            </Button>
                        </a>
                    </div>
                </div>

                {/* Footer Content */}
                <div ref={footerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16 pb-8 border-b border-border/50">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                                <span className="text-white font-bold text-xl">A</span>
                            </div>
                            <span className="text-2xl font-bold text-foreground">Atmo.</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            Partner teknologi strategis untuk bisnis yang ingin bertumbuh.
                            Membangun sistem yang scalable, aman, dan berdampak.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {[Instagram, Linkedin, Twitter].map((Icon, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            {["Services", "Portfolio", "Process", "Pricing", "About Us"].map((item, idx) => (
                                <li key={idx}>
                                    <a href="#" className="hover:text-primary transition-colors flex items-center gap-1 group">
                                        {item}
                                        <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Services</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            {["Landing Page", "AI Chatbot", "FnB System", "System Management", "Accounting"].map((item, idx) => (
                                <li key={idx}>
                                    <a href="#" className="hover:text-primary transition-colors flex items-center gap-1 group">
                                        {item}
                                        <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold mb-4 text-foreground">Contact Us</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Mail className="h-4 w-4 text-primary" />
                                </div>
                                <span className="break-all">fathoniwasesojati@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <Phone className="h-4 w-4 text-primary" />
                                </div>
                                <span>+62 898-5379-396</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <MapPin className="h-4 w-4 text-primary" />
                                </div>
                                <span>Indonesia</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground pb-8">
                    <p>© 2026 Atmo Tech Consultant. All Rights Reserved.</p>
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                        {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item, idx) => (
                            <a key={idx} href="#" className="hover:text-primary transition-colors">{item}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
