"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const techs = ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "PostgreSQL", "AWS", "Framer Motion", "Node.js", "Python"];

export default function TechStack() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const el = marqueeRef.current;
        if (!el) return;

        // Clone content for seamless loop
        const content = el.innerHTML;
        el.innerHTML = content + content; // this is a bit rough for React but works for simple text

        const width = el.scrollWidth / 2;

        gsap.to(el, {
            x: -width,
            duration: 20,
            ease: "none",
            repeat: -1,
        });
    }, { scope: marqueeRef });

    return (
        <section className="py-12 bg-deep-navy border-t border-white/5 overflow-hidden">
            <div className="container mx-auto px-6 mb-8 text-center">
                <p className="text-white/40 text-sm font-medium">Teknologi Modern untuk Skalabilitas Tanpa Batas</p>
            </div>

            <div className="relative w-full overflow-hidden whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
                <div ref={marqueeRef} className="inline-flex gap-16 items-center pr-16">
                    {techs.map((tech, i) => (
                        <span key={i} className="text-2xl font-bold text-white/20 hover:text-electric-blue transition-colors cursor-default">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
