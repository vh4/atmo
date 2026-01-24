import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { SmoothScroll } from "@/components/smooth-scroll";
import { Navbar } from "@/components/layout/navbar";

import { ThemeProvider } from "@/components/theme-provider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Atmo - Jasa Pembuatan Website & Sistem Digital (UMKM, FnB, Toko Online)",
  description: "Atmo menyediakan jasa pembuatan website profesional untuk UMKM, sistem kasir FnB, toko online, dan AI Chatbot. Solusi digital engineered for scale, designed for impact.",
  keywords: [
    "Jasa pembuatan website",
    "Jasa pembuatan website UMKM",
    "Jasa landing page",
    "Jasa pembuatan toko online",
    "Sistem kasir FnB",
    "Aplikasi kasir",
    "Jasa pembuatan software",
    "Web development Indonesia",
    "Atmo Tech",
    "Atmo",
  ],
  authors: [{ name: "Atmo Tech Team" }],
  creator: "Atmo Tech",
  publisher: "Atmo Tech",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Atmo - Solusi Digital & Website Profesional",
    description: "Bangun bisnis Anda dengan website dan sistem digital terbaik dari Atmo. Spesialis UMKM, FnB, dan Toko Online.",
    url: "https://wirsumatmo.tech",
    siteName: "Atmo Tech",
    locale: "id_ID",
    type: "website",
  },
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

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: `[${JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "name": "Atmo Tech",
                "image": "https://wirsumatmo.tech/icon.png",
                "url": "https://wirsumatmo.tech",
                "telephone": "+628985379396",
                "priceRange": "$$",
                "address": {
                  "@type": "PostalAddress",
                  "addressCountry": "ID"
                },
                "openingHoursSpecification": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                  ],
                  "opens": "09:00",
                  "closes": "17:00"
                },
                "hasMap": "https://maps.google.com/?q=Jakarta+Selatan,+Indonesia"
              })},${JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ItemList",
                "itemListElement": [
                  {
                    "@type": "SiteNavigationElement",
                    "position": 1,
                    "name": "Services",
                    "description": "Layanan Jasa Pembuatan Website, Aplikasi, dan AI Chatbot",
                    "url": "https://wirsumatmo.tech/#services"
                  },
                  {
                    "@type": "SiteNavigationElement",
                    "position": 2,
                    "name": "About",
                    "description": "Tentang Atmo Tech Consultant",
                    "url": "https://wirsumatmo.tech/#about"
                  },
                  {
                    "@type": "SiteNavigationElement",
                    "position": 3,
                    "name": "Privacy Policy",
                    "description": "Kebijakan Privasi Atmo",
                    "url": "https://wirsumatmo.tech/privacy"
                  },
                  {
                    "@type": "SiteNavigationElement",
                    "position": 4,
                    "name": "Terms of Service",
                    "description": "Syarat dan Ketentuan Layanan",
                    "url": "https://wirsumatmo.tech/terms"
                  }
                ]
              })}]`
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
