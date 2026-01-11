"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const subtitleRef = useRef<HTMLParagraphElement>(null)
    const buttonsRef = useRef<HTMLDivElement>(null)
    const badgeRef = useRef<HTMLDivElement>(null)
    const floatingRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state to be visible (fallback)
            gsap.set([badgeRef.current, titleRef.current, subtitleRef.current], { opacity: 1, y: 0 })
            if (buttonsRef.current?.children) {
                gsap.set(buttonsRef.current.children, { opacity: 1, y: 0 })
            }

            // Main timeline
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

            tl.fromTo(badgeRef.current,
                { y: -30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, delay: 0.3 }
            )
                .fromTo(titleRef.current,
                    { y: 80, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1 },
                    "-=0.5"
                )
                .fromTo(subtitleRef.current,
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8 },
                    "-=0.6"
                )
                .fromTo(buttonsRef.current?.children || [],
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 },
                    "-=0.4"
                )

            // Floating animation for decorative elements
            gsap.to(floatingRef.current, {
                y: -20,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20 md:py-32"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-primary/5 to-white" />
            <div ref={floatingRef} className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl opacity-50 pointer-events-none" />

            {/* Grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
                    backgroundSize: '40px 40px',
                }}
            />

            <div className="container relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
                {/* Badge */}
                <div
                    ref={badgeRef}
                    className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-medium mb-6 sm:mb-8 backdrop-blur-sm"
                >
                    <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Accepting New Projects for Q1 2025</span>
                </div>

                {/* Title */}
                <h1
                    ref={titleRef}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
                >
                    <span className="block">Engineered for</span>
                    <span className="block bg-gradient-to-r from-primary via-blue-500 to-primary bg-clip-text text-transparent">Scale & Impact</span>
                </h1>

                {/* Subtitle */}
                <p
                    ref={subtitleRef}
                    className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed px-4"
                >
                    Atmo membangun ekosistem digital mulai dari AI Chatbot hingga sistem manajemen kompleks.
                    Mengubah hambatan teknis menjadi keunggulan kompetitif bagi bisnis Anda.
                </p>

                {/* Buttons */}
                <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-2 sm:px-0">
                    <a href="https://wa.me/628985379396" target="_blank" rel="noopener noreferrer">
                        <Button
                            size="lg"
                            className="w-full h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
                        >
                            Mulai Konsultasi Gratis
                            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                        </Button>
                    </a>
                    <Button
                        variant="outline"
                        size="lg"
                        className="h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base rounded-full border-2 hover:bg-primary/5 hover:border-primary hover:text-primary transition-all duration-300"
                    >
                        Lihat Katalog Layanan
                        <ChevronRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                </div>

                {/* Stats or trust badges */}
                <div className="mt-6 sm:mt-12 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-8 text-muted-foreground text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span>50+ Projects Delivered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <span>10+ Enterprise Clients</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                        <span>99% Client Satisfaction</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
