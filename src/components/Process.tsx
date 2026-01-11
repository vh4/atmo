"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    { num: "01", title: "Analisis", desc: "Bedah kebutuhan bisnis Anda." },
    { num: "02", title: "Desain", desc: "Prototyping UI/UX yang intuitif." },
    { num: "03", title: "Development", desc: "Coding dengan standar industri." },
    { num: "04", title: "QA & Launch", desc: "Pengetesan ketat sebelum go-live." },
];

export default function Process() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const items = gsap.utils.toArray(".process-step");
        gsap.from(items, {
            y: 30,
            opacity: 0,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            }
        });
    }, { scope: containerRef });

    return (
        <section id="process" className="py-24 bg-deep-navy relative" ref={containerRef}>
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-pure-white mb-4">Proses Pengerjaan</h2>
                    <p className="text-white/60">Kami memastikan kualitas di setiap langkah.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="process-step relative">
                            <div className="text-6xl font-bold text-white/5 absolute -top-8 left-0 select-none z-0">
                                {step.num}
                            </div>
                            <div className="relative z-10 pt-4">
                                <h3 className="text-xl font-bold text-pure-white mb-2 ml-4 border-l-2 border-electric-blue pl-4">
                                    {step.title}
                                </h3>
                                <p className="text-white/60 text-sm ml-8">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
