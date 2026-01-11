"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    const containerRef = useRef(null);
    const headlineRef = useRef(null);
    const subheadlineRef = useRef(null);
    const ctaRef = useRef(null);
    const visualRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Text Stagger
        tl.from([headlineRef.current, subheadlineRef.current, ctaRef.current], {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            delay: 0.5, // wait for navbar
        });

        // Visual Entrance
        tl.from(visualRef.current, {
            x: 50,
            opacity: 0,
            duration: 1.2,
        }, "-=0.8");

        // Floating animation for visual
        gsap.to(visualRef.current, {
            y: 15,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-deep-navy flex items-center">

            {/* Mesh Gradient Background */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electric-blue/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Content */}
                <div className="max-w-2xl">
                    <h1 ref={headlineRef} className="text-4xl md:text-5xl lg:text-6xl font-bold text-pure-white leading-tight mb-6">
                        Membangun Infrastruktur Digital yang <span className="text-electric-blue">Presisi & Terintegrasi</span>.
                    </h1>
                    <p ref={subheadlineRef} className="text-lg text-white/70 mb-8 max-w-lg leading-relaxed">
                        Dari Sistem Manajemen Kantor hingga AI Chatbot—Kami menghadirkan solusi IT kelas perusahaan untuk mengakselerasi bisnis Anda.
                    </p>
                    <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
                        <Link href="#solutions" className="px-8 py-3.5 bg-electric-blue hover:bg-electric-blue-hover text-pure-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2 group">
                            Lihat Solusi
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link href="#contact" className="px-8 py-3.5 border border-white/20 hover:border-white/40 text-pure-white rounded-lg font-semibold transition-all flex items-center justify-center">
                            Konsultasi Gratis
                        </Link>
                    </div>
                </div>

                {/* Right Visual (Mockup) */}
                <div ref={visualRef} className="relative hidden lg:block">
                    {/* Dashboard Mockup Container */}
                    <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                        <div className="bg-deep-navy/50 rounded-xl h-[300px] w-full p-4 flex flex-col gap-4">
                            {/* Fake UI Elements */}
                            <div className="flex gap-4 mb-4">
                                <div className="w-1/3 h-24 bg-electric-blue/20 rounded-lg animate-pulse"></div>
                                <div className="w-1/3 h-24 bg-white/10 rounded-lg"></div>
                                <div className="w-1/3 h-24 bg-white/10 rounded-lg"></div>
                            </div>
                            <div className="h-32 bg-white/5 rounded-lg w-full"></div>
                            <div className="h-8 bg-white/5 rounded-lg w-1/2"></div>
                        </div>
                    </div>

                    {/* AI Chatbot Floating Card */}
                    <div className="absolute -bottom-10 -left-10 z-20 bg-[#112240] border border-electric-blue/30 p-4 rounded-xl shadow-xl w-64 backdrop-blur-md">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-electric-blue flex items-center justify-center">
                                <span className="text-xs">AI</span>
                            </div>
                            <div className="text-sm font-medium text-white">Assistant</div>
                        </div>
                        <div className="space-y-2">
                            <div className="h-2 bg-white/10 rounded w-full"></div>
                            <div className="h-2 bg-white/10 rounded w-3/4"></div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
