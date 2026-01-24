"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    // Prevents hydration mismatch
    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 animate-pulse" />
        );
    }

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="relative w-10 h-10 rounded-full border border-border bg-secondary/50 flex items-center justify-center transition-all duration-300 hover:bg-secondary hover:scale-105 active:scale-95 group overflow-hidden"
            aria-label="Toggle theme"
        >
            <div className="relative w-5 h-5">
                <Sun
                    className="absolute inset-0 transition-all duration-500 transform dark:rotate-0 dark:scale-100 rotate-90 scale-0 text-yellow-500"
                    size={20}
                />
                <Moon
                    className="absolute inset-0 transition-all duration-500 transform dark:rotate-90 dark:scale-0 rotate-0 scale-100 text-slate-700"
                    size={20}
                />
            </div>

            {/* Subtle glow effect */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md bg-primary/10 pointer-events-none" />
        </button>
    );
}
