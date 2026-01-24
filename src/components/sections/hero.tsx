"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"


export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Simple entry animation
            gsap.from(contentRef.current, {
                y: 20,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.2,
                force3D: true
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 pt-32 pb-20 bg-transparent"
        >
            {/* Subtle glow effect remains as it is static */}
            <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[500px] bg-foreground/[0.05] blur-[120px] rounded-full pointer-events-none" />

            <div
                ref={contentRef}
                className="container relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
            >
                {/* Badge */}
                <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/[0.05] border border-border text-muted-foreground text-xs sm:text-sm font-medium mb-8 backdrop-blur-md hover:bg-foreground/[0.08] transition-colors"
                >
                    <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                    <span>Accepting New Projects for Q1 2025</span>
                </div>

                {/* Title */}
                <h1
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-8 leading-[1.05] next-gradient-text"
                >
                    Engineered for <br className="hidden sm:block" />
                    Scale & Impact
                </h1>

                {/* Subtitle */}
                <p
                    className="text-muted-foreground text-lg sm:text-xl max-w-2xl mb-12 leading-relaxed px-4"
                >
                    Atmo membangun ekosistem digital mulai dari AI Chatbot hingga sistem manajemen kompleks.
                    Mengubah hambatan teknis menjadi keunggulan kompetitif bagi bisnis Anda.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-2 sm:px-0">
                    <a href="https://wa.me/628985379396" target="_blank" rel="noopener noreferrer">
                        <Button
                            size="lg"
                            className="w-full h-12 px-8 text-base rounded-full transition-all font-semibold"
                        >
                            Mulai Konsultasi Gratis
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </a>
                    <Button
                        variant="outline"
                        size="lg"
                        className="h-12 px-8 text-base rounded-full transition-all"
                    >
                        Lihat Katalog Layanan
                        <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
        </section>
    )
}

