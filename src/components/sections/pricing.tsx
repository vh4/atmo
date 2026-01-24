"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { Check, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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
                    start: "top 80%",
                }
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section id="pricing" ref={sectionRef} className="py-24 md:py-32 px-4 bg-transparent relative border-t border-border/50">
            <div className="container max-w-7xl mx-auto relative z-10" ref={contentRef}>
                {/* Header */}
                <div className="max-w-3xl mb-16">
                    <span className="inline-block text-muted-foreground font-medium text-sm uppercase tracking-widest mb-4">
                        Investment
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-foreground tracking-tight">
                        Transparent <span className="text-muted-foreground/40">Pricing</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Tidak ada biaya tersembunyi. Harga disesuaikan dengan kompleksitas fitur.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => (
                        <div
                            key={idx}
                            className={cn(
                                "next-card p-8 flex flex-col h-full group",
                                service.popular && "border-primary/50 bg-accent/30"
                            )}
                        >
                            {/* Popular badge */}
                            {service.popular && (
                                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground border-0 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                                    Most Popular
                                </Badge>
                            )}

                            <div className="mb-8">
                                <h3 className="text-lg font-bold mb-4 text-foreground transition-colors">
                                    {service.name}
                                </h3>
                                <div className="flex items-baseline gap-1 mb-2">
                                    <span className="text-4xl font-bold text-foreground tracking-tighter">{service.price}</span>
                                    <span className="text-xl text-muted-foreground/40">{service.priceSuffix}</span>
                                </div>
                                <p className="text-xs text-muted-foreground/40 font-medium uppercase tracking-widest">
                                    Est. {service.time}
                                </p>
                            </div>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {service.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-3 text-sm text-muted-foreground">
                                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a href="https://wa.me/628985379396" target="_blank" rel="noopener noreferrer" className="block mt-auto">
                                <Button
                                    className={cn(
                                        "w-full h-12 rounded-lg transition-all font-bold",
                                        !service.popular && "hover:bg-accent"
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

