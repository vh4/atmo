"use client"

import { useRef, useLayoutEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight, Bot, Coffee, Database, Layout, LineChart } from "lucide-react"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

interface BentoItemProps {
    title: string
    description: string
    icon: React.ReactNode
    time: string
    className?: string
    index: number
}

const BentoItem = ({ title, description, icon, time, className, index }: BentoItemProps) => {
    const itemRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(itemRef.current, {
                y: 60,
                opacity: 0,
                duration: 0.8,
                delay: index * 0.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: itemRef.current,
                    start: "top 85%",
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
                "group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white border border-border/50 p-5 sm:p-6 md:p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 hover:border-primary/30",
                className
            )}
        >
            {/* Background gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex h-full flex-col justify-between relative z-10">
                {/* Icon */}
                <div className="mb-4 md:mb-6 inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-blue-500/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20">
                    {icon}
                </div>

                <div className="space-y-2 md:space-y-3">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {title}
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        {description}
                    </p>
                </div>

                {/* Time badge */}
                <div className="mt-4 md:mt-6 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                        <span>{time}</span>
                    </div>
                    <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                        <ArrowUpRight className="h-4 w-4 md:h-5 md:w-5 text-primary" />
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
        icon: <Database className="h-6 w-6 md:h-7 md:w-7" />,
        time: "1 - 3 Bulan",
        className: "sm:col-span-2 lg:col-span-2",
    },
    {
        title: "FnB & Coffee Tech",
        description: "POS, Inventory, & Loyalty System yang terintegrasi untuk bisnis kuliner.",
        icon: <Coffee className="h-6 w-6 md:h-7 md:w-7" />,
        time: "1 - 3 Bulan",
        className: "sm:col-span-1 lg:col-span-1",
    },
    {
        title: "AI Chatbot",
        description: "Customer Support 24/7 dengan kecerdasan buatan dan NLP.",
        icon: <Bot className="h-6 w-6 md:h-7 md:w-7" />,
        time: "3 - 5 Bulan",
        className: "sm:col-span-1 lg:col-span-1",
    },
    {
        title: "Accounting & Sales",
        description: "Akurasi data keuangan, laporan pajak, dan jurnal otomatis.",
        icon: <LineChart className="h-6 w-6 md:h-7 md:w-7" />,
        time: "3 - 5 Bulan",
        className: "sm:col-span-1 lg:col-span-1",
    },
    {
        title: "Landing Page & E-Katalog",
        description: "Visual yang menjual dengan performa tinggi dan SEO friendly.",
        icon: <Layout className="h-6 w-6 md:h-7 md:w-7" />,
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
        <section className="py-16 md:py-24 lg:py-32 px-4 bg-gradient-to-b from-white via-secondary/30 to-white">
            <div className="container max-w-6xl mx-auto">
                {/* Header */}
                <div ref={headerRef} className="text-center mb-12 md:mb-16">
                    <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                        Our Services
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
                        Our <span className="text-primary">Specialization</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
                        Fokus pada solusi teknis yang memberikan dampak nyata pada operasional bisnis.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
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
