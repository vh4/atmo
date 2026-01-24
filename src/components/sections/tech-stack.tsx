"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { Terminal, Cpu, Database, Layers, Palette, Code2, Globe, Zap, Atom, Server, Coffee } from "lucide-react"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

const techStacks = [
    {
        title: "Frontend",
        image: "/assets/3d/frontend.png",
        icon: Atom,
        description: "User Interface berperforma tinggi dengan interaksi mulus dan SEO-friendly.",
        techs: [
            { name: "Next.js", icon: Globe },
            { name: "React.js", icon: Atom },
            { name: "Tailwind CSS", icon: Palette },
        ],
    },
    {
        title: "Backend",
        image: "/assets/3d/backend.png",
        icon: Terminal,
        description: "Infrastruktur server yang robust, aman, dan scalable untuk menangani jutaan request.",
        techs: [
            { name: "Node.js", icon: Server },
            { name: "PHP", icon: Code2 },
            { name: "Laravel", icon: Zap },
            { name: "Golang", icon: Cpu },
            { name: "Spring Boot", icon: Coffee },
        ],
    },
    {
        title: "Database",
        image: "/assets/3d/database.png",
        icon: Database,
        description: "Manajemen data yang konsisten dan reliabel dengan ketersediaan tinggi.",
        techs: [
            { name: "PostgreSQL", icon: Database },
            { name: "MongoDB", icon: Layers },
            { name: "MySQL", icon: Database },
            { name: "Redis", icon: Zap },
        ],
    },
]

export function TechStack() {
    const containerRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const cardsRef = useRef<HTMLDivElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.from(headerRef.current, {
                y: 30,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 90%",
                }
            })

            // Cards animation - Using fromTo to ensure visibility and prevent "stuck" hidden state
            if (cardsRef.current?.children) {
                gsap.fromTo(cardsRef.current.children,
                    {
                        y: 50,
                        opacity: 0
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        stagger: 0.2,
                        ease: "power2.out",
                        force3D: true,
                        scrollTrigger: {
                            trigger: cardsRef.current,
                            start: "top 85%",
                        }
                    }
                )
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={containerRef} className="py-24 md:py-32 bg-transparent relative overflow-hidden">
            <div className="container max-w-6xl mx-auto px-4 relative z-10">
                <div ref={headerRef} className="text-center mb-20">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        Modern Tech Stack
                    </h2>
                    <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
                        Kami menggunakan ekosistem teknologi terbaik untuk membangun sistem yang performant,
                        maintainable, dan siap untuk scale-up.
                    </p>
                </div>

                <div
                    ref={cardsRef}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {techStacks.map((stack, idx) => {
                        const MainIcon = stack.icon
                        return (
                            <div
                                key={idx}
                                className="next-card group p-8 flex flex-col items-center text-center gap-6 transition-all duration-500 overflow-visible hover:-translate-y-2"
                            >
                                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <MainIcon className="w-12 h-12 text-foreground" />
                                </div>

                                <div className="relative w-40 h-40 sm:w-48 sm:h-48 -mt-12 mb-2 group-hover:scale-110 transition-transform duration-700 ease-out">
                                    <div className="absolute inset-0 bg-white/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <Image
                                        src={stack.image}
                                        alt={stack.title}
                                        fill
                                        className="object-contain pointer-events-none drop-shadow-2xl z-10"
                                    />
                                </div>

                                <div className="z-10 w-full flex flex-col items-center">
                                    <h3 className="text-2xl font-bold text-foreground mb-3 tracking-tight">
                                        {stack.title}
                                    </h3>
                                    <p className="text-muted-foreground/60 text-sm mb-6 leading-relaxed min-h-[40px]">
                                        {stack.description}
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-3">
                                        {stack.techs.map((tech) => {
                                            const TechIcon = tech.icon
                                            return (
                                                <div
                                                    key={tech.name}
                                                    className="flex items-center gap-2 px-3 py-1.5 bg-foreground/5 border border-border rounded-lg group/item hover:bg-foreground/10 hover:border-foreground/20 transition-all"
                                                >
                                                    <TechIcon className="w-3.5 h-3.5 text-muted-foreground/40 group-hover/item:text-foreground transition-colors" />
                                                    <span className="text-xs font-bold text-muted-foreground/50 group-hover/item:text-foreground/90 tracking-wider uppercase">
                                                        {tech.name}
                                                    </span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
