import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { SmoothScroll } from "@/components/smooth-scroll";
import { Navbar } from "@/components/layout/navbar";

import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from '@vercel/analytics/next';

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://wirsumatmo.tech'),
  verification: {
    google: '-oaKYyk8IPkC3gIrsmSHwZHDZz4GbgleomxKAkalnD4',
  },
  title: "Atmo - Engineered for Scale, Designed for Impact",
  description: "Atmo membangun ekosistem digital mulai dari AI Chatbot hingga sistem manajemen kompleks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${plusJakarta.variable} antialiased selection:bg-white selection:text-black`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {/* Global Unified Background Grid */}
          <div className="fixed inset-0 next-grid pointer-events-none z-0" />

          <main className="relative z-10">
            <SmoothScroll>
              <Navbar />
              {children}
            </SmoothScroll>
          </main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
