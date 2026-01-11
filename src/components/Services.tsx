"use client";

import { useRef } from "react";
import { LayoutGrid, Coffee, MessageSquare, BarChart3, Monitor } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        title: "System Management",
        description: "Digitalisasi alur kerja kantor secara menyeluruh.",
        icon: <LayoutGrid className="w-8 h-8 text-white" />,
        colSpan: "md:col-span-2",
    },
    {
        title: "FnB & Coffee POS",
        description: "Sistem kasir & stok yang didesain untuk kecepatan.",
        icon: <Coffee className="w-8 h-8 text-white" />,
        colSpan: "md:col-span-1",
    },
    {
        title: "AI Chatbot",
        description: "Automasi layanan pelanggan 24/7 dengan NLP modern.",
        icon: <MessageSquare className="w-8 h-8 text-white" />,
        colSpan: "md:col-span-1",
    },
    {
        title: "Accounting & Sales",
        description: "Laporan keuangan real-time dengan akurasi tinggi.",
        icon: <BarChart3 className="w-8 h-8 text-white" />,
        colSpan: "md:col-span-1",
    },
    {
        title: "Landing Website",
        description: "Performa tinggi, SEO-friendly, dan desain premium.",
        icon: <Monitor className="w-8 h-8 text-white" />,
        colSpan: "md:col-span-1",
    },
];

export default function Services() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const cards = gsap.utils.toArray(".service-card");

        gsap.from(cards, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse",
            },
        });
    }, { scope: containerRef });

    return (
        <section id="services" className="py-24 bg-deep-navy relative z-10" ref={containerRef}>
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-pure-white mb-4">Layanan Kami</h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Solusi komprehensif untuk setiap kebutuhan bisnis Anda.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`service-card group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-electric-blue transition-colors duration-300 ${service.colSpan}`}
                        >
                            <div className="mb-6 bg-electric-blue/10 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-pure-white mb-3 group-hover:text-electric-blue transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
