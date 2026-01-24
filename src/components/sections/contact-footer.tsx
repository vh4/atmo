"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { Mail, MessageCircle, Phone, MapPin, ArrowUpRight, Instagram, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactFooter() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(contentRef.current, {
                y: 20,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                },
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <footer id="contact" ref={sectionRef} className="relative bg-transparent pt-24 pb-12 overflow-hidden border-t border-border/50">
            <div className="container max-w-6xl mx-auto px-4 relative z-10" ref={contentRef}>

                {/* CTA Section */}
                <div
                    className="relative overflow-hidden rounded-2xl bg-foreground p-8 md:p-16 text-center mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-background tracking-tight">
                        Ready to Build the Future?
                    </h2>
                    <p className="text-background/80 text-base md:text-lg mb-10 max-w-2xl mx-auto font-medium">
                        Konsultasikan kebutuhan sistem Anda langsung dengan tim expert kami.
                        Dari ide hingga eksekusi, kami siap membantu.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="https://wa.me/628985379396" target="_blank" rel="noopener noreferrer">
                            <Button
                                size="lg"
                                className="w-full h-14 px-8 text-base rounded-full bg-background text-foreground hover:bg-background/90 transition-all font-bold"
                            >
                                <MessageCircle className="mr-2 h-5 w-5" />
                                Chat via WhatsApp
                            </Button>
                        </a>
                        <a href="mailto:fathoniwasesojati@gmail.com">
                            <Button
                                size="lg"
                                variant="outline"
                                className="w-full h-14 px-8 text-base rounded-full border border-background/20 bg-transparent text-background hover:bg-background/10 transition-all font-bold"
                            >
                                <Mail className="mr-2 h-5 w-5" />
                                Send us an Email
                            </Button>
                        </a>
                    </div>
                </div>

                {/* Footer Content */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 pb-12 border-b border-border/50">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-primary-foreground font-extrabold text-lg tracking-tighter">A</span>
                            </div>
                            <span className="text-xl font-bold text-foreground tracking-tight">Atmo.</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            Partner teknologi strategis untuk bisnis yang ingin bertumbuh.
                            Membangun sistem yang scalable, aman, dan berdampak.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-4">
                            {[Instagram, Linkedin, Twitter].map((Icon, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold mb-6 text-foreground text-sm uppercase tracking-widest">Quick Links</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            {[
                                { name: "Services", href: "#services" },
                                { name: "Process", href: "#process" },
                                { name: "Pricing", href: "#pricing" },
                                { name: "About Us", href: "#about" }
                            ].map((item, idx) => (
                                <li key={idx}>
                                    <a href={item.href} className="hover:text-foreground transition-colors">
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold mb-6 text-foreground text-sm uppercase tracking-widest">Services</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            {["Landing Page", "AI Chatbot", "FnB System", "System Management", "Accounting"].map((item, idx) => (
                                <li key={idx}>
                                    <a href="#services" className="hover:text-foreground transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold mb-6 text-foreground text-sm uppercase tracking-widest">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <Mail className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                <span className="break-all">fathoniwasesojati@gmail.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                <span>+62 898-5379-396</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                <span>Indonesia</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground/50">
                    <p>© 2026 Atmo Tech Consultant. All Rights Reserved.</p>
                    <div className="flex gap-8">
                        <a href="/privacy" className="hover:text-foreground transition-colors uppercase tracking-widest">Privacy Policy</a>
                        <a href="/terms" className="hover:text-foreground transition-colors uppercase tracking-widest">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

