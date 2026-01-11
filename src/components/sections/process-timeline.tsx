"use client"

import { useRef, useLayoutEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Lightbulb, Palette, Code2, TestTube, Rocket, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

const steps = [
    {
        id: "01",
        title: "Discovery",
        desc: "Deep talk mengenai kebutuhan bisnis. Memahami pain points dan goals Anda secara mendalam.",
        days: "1-3 Hari",
        icon: Lightbulb,
        color: "from-amber-400 to-orange-500"
    },
    {
        id: "02",
        title: "Prototyping",
        desc: "Penentuan desain UI/UX, database schema, dan alur sistem yang optimal.",
        days: "1 Minggu",
        icon: Palette,
        color: "from-pink-400 to-rose-500"
    },
    {
        id: "03",
        title: "Development",
        desc: "Proses coding transparan dengan update berkala via Trello/WhatsApp.",
        days: "Flexible",
        icon: Code2,
        color: "from-blue-400 to-indigo-500"
    },
    {
        id: "04",
        title: "Testing & QC",
        desc: "Memastikan sistem bebas bug, aman, dan memiliki performa tinggi.",
        days: "Flexible",
        icon: TestTube,
        color: "from-emerald-400 to-teal-500"
    },
    {
        id: "05",
        title: "Deployment",
        desc: "Peluncuran ke production, setup server, dan training penggunaan sistem.",
        days: "1-2 Hari",
        icon: Rocket,
        color: "from-violet-400 to-purple-500"
    }
]

export function ProcessTimeline() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const timelineRef = useRef<HTMLDivElement>(null)
    const [activeStep, setActiveStep] = useState(0)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation - one time only
            gsap.from(headerRef.current?.children || [], {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
            })

            // Timeline container animation
            gsap.from(timelineRef.current, {
                opacity: 0,
                y: 80,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: timelineRef.current,
                    start: "top 85%",
                    toggleActions: "play none none none",
                },
            })

            // Active step based on scroll
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top 40%",
                end: "bottom 60%",
                onUpdate: (self) => {
                    const progress = self.progress
                    const stepIndex = Math.min(Math.floor(progress * steps.length), steps.length - 1)
                    setActiveStep(stepIndex)
                },
            })

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="py-20 md:py-32 lg:py-40 px-4 bg-gradient-to-b from-white via-secondary/20 to-white relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-400/5 blur-3xl rounded-full pointer-events-none" />

            <div className="container max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div ref={headerRef} className="text-center mb-16 md:mb-24">
                    <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                        Our Workflow
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                        The <span className="bg-gradient-to-r from-primary via-blue-500 to-primary bg-clip-text text-transparent">Atmo</span> Process
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
                        Transparan dan terstruktur. Setiap langkah dirancang untuk memastikan hasil terbaik.
                    </p>
                </div>

                {/* Timeline */}
                <div ref={timelineRef} className="relative">
                    {/* Desktop View - Horizontal Stepper */}
                    <div className="hidden lg:block">
                        {/* Progress Line */}
                        <div className="absolute top-16 left-0 right-0 h-1 bg-secondary rounded-full">
                            <div
                                className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full transition-all duration-700 ease-out"
                                style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
                            />
                        </div>

                        {/* Steps */}
                        <div className="grid grid-cols-5 gap-4">
                            {steps.map((step, index) => {
                                const Icon = step.icon
                                const isActive = index <= activeStep
                                const isCurrent = index === activeStep

                                return (
                                    <div key={index} className="relative">
                                        {/* Step Circle */}
                                        <div className="flex flex-col items-center">
                                            <div
                                                className={cn(
                                                    "relative w-32 h-32 rounded-3xl flex items-center justify-center transition-all duration-500 cursor-pointer group",
                                                    isCurrent
                                                        ? `bg-gradient-to-br ${step.color} shadow-2xl shadow-primary/30 scale-110`
                                                        : isActive
                                                            ? "bg-gradient-to-br from-primary/20 to-blue-500/20 shadow-lg"
                                                            : "bg-secondary hover:bg-secondary/80"
                                                )}
                                                onClick={() => setActiveStep(index)}
                                            >
                                                <Icon className={cn(
                                                    "h-12 w-12 transition-all duration-300",
                                                    isCurrent ? "text-white" : isActive ? "text-primary" : "text-muted-foreground"
                                                )} />

                                                {/* Step number badge */}
                                                <div className={cn(
                                                    "absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                                                    isCurrent
                                                        ? "bg-white text-primary shadow-lg"
                                                        : isActive
                                                            ? "bg-primary text-white"
                                                            : "bg-muted text-muted-foreground"
                                                )}>
                                                    {step.id}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className={cn(
                                                "mt-6 text-center transition-all duration-500",
                                                isCurrent ? "opacity-100" : "opacity-60"
                                            )}>
                                                <h3 className={cn(
                                                    "text-lg font-bold mb-2 transition-colors",
                                                    isCurrent ? "text-primary" : "text-foreground"
                                                )}>
                                                    {step.title}
                                                </h3>
                                                <p className="text-sm text-muted-foreground leading-relaxed mb-3 min-h-[60px]">
                                                    {step.desc}
                                                </p>
                                                <span className={cn(
                                                    "inline-block px-3 py-1 rounded-full text-xs font-medium transition-all",
                                                    isCurrent
                                                        ? "bg-primary/10 text-primary"
                                                        : "bg-secondary text-muted-foreground"
                                                )}>
                                                    Est. {step.days}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Mobile/Tablet View - Vertical Timeline */}
                    <div className="lg:hidden space-y-6">
                        {steps.map((step, index) => {
                            const Icon = step.icon
                            const isActive = index <= activeStep
                            const isCurrent = index === activeStep

                            return (
                                <div
                                    key={index}
                                    className={cn(
                                        "relative flex gap-4 md:gap-6 p-4 md:p-6 rounded-2xl border transition-all duration-500",
                                        isCurrent
                                            ? "bg-white border-primary shadow-xl shadow-primary/10"
                                            : "bg-white/50 border-border/50 hover:border-primary/30"
                                    )}
                                    onClick={() => setActiveStep(index)}
                                >
                                    {/* Icon */}
                                    <div className={cn(
                                        "shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center transition-all duration-500",
                                        isCurrent
                                            ? `bg-gradient-to-br ${step.color} shadow-lg`
                                            : isActive
                                                ? "bg-primary/10"
                                                : "bg-secondary"
                                    )}>
                                        <Icon className={cn(
                                            "h-6 w-6 md:h-7 md:w-7",
                                            isCurrent ? "text-white" : isActive ? "text-primary" : "text-muted-foreground"
                                        )} />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={cn(
                                                "text-xs font-bold",
                                                isCurrent ? "text-primary" : "text-muted-foreground"
                                            )}>
                                                STEP {step.id}
                                            </span>
                                            <span className={cn(
                                                "px-2 py-0.5 rounded-full text-xs",
                                                isCurrent ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"
                                            )}>
                                                {step.days}
                                            </span>
                                        </div>
                                        <h3 className={cn(
                                            "text-lg md:text-xl font-bold mb-1 transition-colors",
                                            isCurrent ? "text-primary" : "text-foreground"
                                        )}>
                                            {step.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </div>

                                    {/* Arrow indicator */}
                                    <div className={cn(
                                        "shrink-0 self-center transition-all duration-300",
                                        isCurrent ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                                    )}>
                                        <ArrowRight className="h-5 w-5 text-primary" />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
