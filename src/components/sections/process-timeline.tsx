"use client"

import { useState, useLayoutEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Lightbulb, Palette, Code2, TestTube, Rocket, ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)
import { cn } from "@/lib/utils"

const steps = [
    {
        id: "01",
        title: "Discovery",
        desc: "Deep talk mengenai kebutuhan bisnis. Memahami pain points dan goals Anda secara mendalam.",
        days: "1-3 Hari",
        icon: Lightbulb,
    },
    {
        id: "02",
        title: "Prototyping",
        desc: "Penentuan desain UI/UX, database schema, dan alur sistem yang optimal.",
        days: "1 Minggu",
        icon: Palette,
    },
    {
        id: "03",
        title: "Development",
        desc: "Proses coding transparan dengan update berkala via Trello/WhatsApp.",
        days: "Flexible",
        icon: Code2,
    },
    {
        id: "04",
        title: "Testing & QC",
        desc: "Memastikan sistem bebas bug, aman, dan memiliki performa tinggi.",
        days: "Flexible",
        icon: TestTube,
    },
    {
        id: "05",
        title: "Deployment",
        desc: "Peluncuran ke production, setup server, dan training penggunaan sistem.",
        days: "1-2 Hari",
        icon: Rocket,
    }
]

export function ProcessTimeline() {
    const [activeStep, setActiveStep] = useState(0)

    return (
        <section id="process" className="py-24 md:py-32 px-4 bg-transparent relative overflow-hidden">

            <div className="container max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="max-w-3xl mb-16 md:mb-24 relative">
                    <span className="inline-block text-muted-foreground font-medium text-sm uppercase tracking-widest mb-4">
                        Our Workflow
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-foreground tracking-tight">
                        The Atmo Process
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Transparan dan terstruktur. Setiap langkah dirancang untuk memastikan hasil terbaik.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Desktop View */}
                    <div className="hidden lg:block">
                        <div className="grid grid-cols-5 gap-8">
                            {steps.map((step, index) => {
                                const Icon = step.icon
                                const isCurrent = index === activeStep

                                return (
                                    <div
                                        key={index}
                                        className="relative group cursor-pointer"
                                        onClick={() => setActiveStep(index)}
                                    >
                                        <div className={cn(
                                            "mb-6 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 border",
                                            isCurrent
                                                ? "bg-primary border-primary text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.2)]"
                                                : "bg-card border-border text-muted-foreground group-hover:border-foreground/30"
                                        )}>
                                            <Icon className="h-7 w-7" />
                                        </div>

                                        <div className={cn(
                                            "transition-all duration-300",
                                            isCurrent ? "opacity-100" : "opacity-40 group-hover:opacity-60"
                                        )}>
                                            <span className="text-[10px] font-bold text-muted-foreground mb-2 block uppercase tracking-widest">
                                                Step {step.id}
                                            </span>
                                            <h3 className="text-lg font-bold text-foreground mb-3">
                                                {step.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {step.desc}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Mobile View */}
                    <div className="lg:hidden space-y-6">
                        {steps.map((step, index) => {
                            const Icon = step.icon
                            const isCurrent = index === activeStep

                            return (
                                <div
                                    key={index}
                                    className={cn(
                                        "p-6 rounded-xl border border-border transition-all duration-300",
                                        isCurrent ? "bg-foreground/5 border-foreground/10" : "bg-transparent"
                                    )}
                                    onClick={() => setActiveStep(index)}
                                >
                                    <div className="flex gap-5">
                                        <div className={cn(
                                            "shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border",
                                            isCurrent ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground"
                                        )}>
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className={cn(
                                                "font-bold mb-1 transition-colors",
                                                isCurrent ? "text-foreground" : "text-muted-foreground"
                                            )}>
                                                {step.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {step.desc}
                                            </p>
                                        </div>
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

