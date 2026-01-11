"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    useGSAP(() => {
        gsap.from("#navbar", {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
        });
    }, []);

    return (
        <nav
            id="navbar"
            className="fixed top-0 left-0 w-full z-50 bg-deep-navy/80 backdrop-blur-md border-b border-white/10"
        >
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-pure-white">
                    TechSolutions
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {["Services", "Solutions", "Portfolio", "Process"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-white/70 hover:text-electric-blue transition-colors text-sm font-medium"
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden md:block">
                    <Link
                        href="#contact"
                        className="bg-electric-blue hover:bg-electric-blue-hover text-pure-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105"
                    >
                        Get a Quote
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-pure-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-deep-navy border-t border-white/10 absolute w-full px-6 py-4">
                    <div className="flex flex-col space-y-4">
                        {["Services", "Solutions", "Portfolio", "Process"].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-white/70 hover:text-electric-blue"
                                onClick={() => setIsOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                        <Link
                            href="#contact"
                            className="bg-electric-blue text-center text-pure-white px-6 py-2.5 rounded-lg font-medium"
                            onClick={() => setIsOpen(false)}
                        >
                            Get a Quote
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
