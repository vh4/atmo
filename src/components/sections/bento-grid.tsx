"use client"

import { useRef, useLayoutEffect } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

interface BentoItemProps {
    title: string
    description: string
    image: string
    time: string
    className?: string
    index: number
}

const BentoItem = ({ title, description, image, time, className, index }: BentoItemProps) => {
    const itemRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(itemRef.current, {
                y: 40,
                scale: 0.95,
                opacity: 0,
                duration: 0.4,
                delay: index * 0.05,
                ease: "back.out(2)",
                force3D: true,
                scrollTrigger: {
                    trigger: itemRef.current,
                    start: "top 95%",
                    toggleActions: "play none none none",
                },
            })
        }, itemRef)
        return () => ctx.revert()
    }, [index])

    return (
        <div
            ref={itemRef}
            className={cn(
                "next-card group p-8 flex flex-col h-full",
                className
            )}
        >
            <div className="flex h-full flex-col justify-between relative z-10">
                {/* 3D Asset */}
                <div className="mb-8 relative h-48 w-full flex items-center justify-center group-hover:scale-110 transition-transform duration-700 ease-out">
                    <Image
                        src={image}
                        alt={title}
                        width={200}
                        height={200}
                        className="object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
                    />
                </div>

                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-foreground tracking-tight transition-colors">
                        {title}
                    </h3>
                    <p className="text-muted-foreground/80 text-base leading-relaxed">
                        {description}
                    </p>
                </div>

                {/* Time badge */}
                <div className="mt-10 flex items-center justify-between group/btn">
                    <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-muted-foreground/60 transition-colors">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                        {time}
                    </div>
                    <div className="h-10 w-10 rounded-full bg-foreground/5 border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 ease-out">
                        <ArrowUpRight className="h-5 w-5 text-foreground" />
                    </div>
                </div>
            </div>
        </div>
    )
}

const services = [
    {
        title: "System Management Office",
        description: "Fokus pada efisiensi alur kerja internal. Otomatisasi proses manual menjadi digital.",
        image: "/assets/3d/system.png",
        time: "1 - 3 Bulan",
        className: "sm:col-span-2 lg:col-span-2",
    },
    {
        title: "FnB & Coffee Tech",
        description: "POS, Inventory, & Loyalty System yang terintegrasi untuk bisnis kuliner.",
        image: "/assets/3d/fnb.png",
        time: "1 - 3 Bulan",
        className: "sm:col-span-1 lg:col-span-1",
    },
    {
        title: "AI Chatbot",
        description: "Customer Support 24/7 dengan kecerdasan buatan dan NLP.",
        image: "/assets/3d/ai.png",
        time: "3 - 5 Bulan",
        className: "sm:col-span-1 lg:col-span-1",
    },
    {
        title: "Accounting & Sales",
        description: "Akurasi data keuangan, laporan pajak, dan jurnal otomatis.",
        image: "/assets/3d/accounting.png",
        time: "3 - 5 Bulan",
        className: "sm:col-span-1 lg:col-span-1",
    },
    {
        title: "Landing Page & E-Katalog",
        description: "Visual yang menjual dengan performa tinggi dan SEO friendly.",
        image: "/assets/3d/landing.png",
        time: "5 - 10 Hari",
        className: "sm:col-span-1 lg:col-span-1",
    },
]

export function BentoGrid() {
    const headerRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(headerRef.current?.children || [], {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 85%",
                },
            })
        }, headerRef)
        return () => ctx.revert()
    }, [])

    return (
        <section id="services" className="py-24 md:py-32 bg-transparent relative overflow-hidden">
            {/* Background glow remains as it is static */}
            <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-foreground/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container max-w-6xl mx-auto px-4 relative z-10">
                {/* Header */}
                <div ref={headerRef} className="max-w-3xl mb-16 md:mb-24">
                    <span className="inline-block text-muted-foreground/40 font-bold text-xs uppercase tracking-[0.2em] mb-4">
                        Capabilities
                    </span>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-foreground tracking-tighter leading-tight">
                        Engineered for <br />
                        <span className="text-muted-foreground/40">Scale & Impact</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl text-lg md:text-xl font-medium">
                        Fokus pada solusi teknis yang memberikan dampak nyata pada operasional bisnis.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <BentoItem
                            key={index}
                            index={index}
                            {...service}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
