"use client"

import { useRef, useLayoutEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Check, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

const services = [
    {
        name: "Landing Page / E-Katalog",
        price: "Rp 3.5jt",
        priceSuffix: "+",
        time: "5 - 10 Hari Kerja",
        features: [
            "Modern UI/UX Design",
            "SEO Optimization",
            "Copywriting",
            "Responsive Mobile/Desktop",
            "Analytics Integration"
        ]
    },
    {
        name: "AI Chatbot (WA/Web)",
        price: "Rp 5.0jt",
        priceSuffix: "+",
        time: "1 - 2 Minggu",
        features: [
            "Custom Knowledge Base",
            "WhatsApp API Integration",
            "24/7 Automated Support",
            "Sentiment Analysis",
            "Handover to Human"
        ]
    },
    {
        name: "FnB & Coffee System",
        price: "Rp 7.5jt",
        priceSuffix: "+",
        time: "2 - 4 Minggu",
        features: [
            "Point of Sale (POS)",
            "Inventory Management",
            "Multi-outlet Support",
            "Kitchen Display System",
            "Financial Reports"
        ]
    },
    {
        name: "System Management",
        price: "Rp 15.0jt",
        priceSuffix: "+",
        time: "4 - 8 Minggu",
        popular: true,
        features: [
            "Custom Business Logic",
            "Role-Based Access",
            "Cloud Infrastructure",
            "API Development",
            "Real-time Dashboard"
        ]
    },
    {
        name: "Accounting & Sales",
        price: "Rp 10.0jt",
        priceSuffix: "+",
        time: "3 - 5 Minggu",
        features: [
            "Automated Journaling",
            "Tax Reports",
            "Invoicing System",
            "Cash Flow Analysis",
            "Multi-currency"
        ]
    }
]

export function Pricing() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const cardsRef = useRef<(HTMLDivElement | null)[]>([])

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.from(headerRef.current?.children || [], {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 85%",
                },
            })

            // Cards animation
            cardsRef.current.forEach((card, index) => {
                if (card) {
                    gsap.from(card, {
                        y: 80,
                        opacity: 0,
                        scale: 0.95,
                        duration: 0.8,
                        delay: index * 0.1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 90%",
                            toggleActions: "play none none none",
                        },
                    })
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="py-16 md:py-24 lg:py-32 px-4 bg-gradient-to-b from-secondary/20 via-white to-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/5 blur-3xl rounded-full pointer-events-none" />

            <div className="container max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div ref={headerRef} className="text-center mb-12 md:mb-16">
                    <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                        Investment
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
                        Transparent <span className="text-primary">Pricing</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
                        Tidak ada biaya tersembunyi. Harga disesuaikan dengan kompleksitas fitur.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {services.map((service, idx) => (
                        <div
                            key={idx}
                            ref={(el) => { cardsRef.current[idx] = el }}
                            className={cn(
                                "relative p-6 md:p-8 rounded-2xl md:rounded-3xl border transition-all duration-500 hover:-translate-y-2 bg-white group",
                                service.popular
                                    ? "border-primary shadow-xl shadow-primary/10 ring-2 ring-primary/20"
                                    : "border-border/50 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30"
                            )}
                        >
                            {/* Popular badge */}
                            {service.popular && (
                                <Badge className="absolute -top-3 left-6 bg-gradient-to-r from-primary to-blue-500 text-white border-0 shadow-lg shadow-primary/30 px-4 py-1">
                                    <Star className="h-3 w-3 mr-1 fill-current" />
                                    Most Popular
                                </Badge>
                            )}

                            <div className="mb-6">
                                <h3 className="text-lg md:text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{service.name}</h3>
                                <div className="flex items-baseline gap-1 mb-2">
                                    <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">{service.price}</span>
                                    <span className="text-xl text-primary">{service.priceSuffix}</span>
                                </div>
                                <p className="text-sm text-muted-foreground flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    Est. {service.time}
                                </p>
                            </div>

                            <ul className="space-y-3 mb-8">
                                {service.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <Check className="h-3 w-3 text-primary" />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a href="https://wa.me/628985379396" target="_blank" rel="noopener noreferrer" className="block">
                                <Button
                                    className={cn(
                                        "w-full h-12 rounded-xl transition-all duration-300",
                                        service.popular
                                            ? "bg-gradient-to-r from-primary to-blue-500 hover:shadow-lg hover:shadow-primary/30 hover:scale-105"
                                            : "hover:bg-primary hover:text-white"
                                    )}
                                    variant={service.popular ? "default" : "outline"}
                                >
                                    Konsultasi Sekarang
                                </Button>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
