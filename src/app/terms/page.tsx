"use client"

import { Navbar } from "@/components/layout/navbar"
import { ContactFooter } from "@/components/sections/contact-footer"

export default function TermsOfService() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
            <Navbar />
            <div className="container max-w-4xl mx-auto px-4 pt-32 pb-20">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-12">
                    Terms of Service
                </h1>

                <div className="space-y-12 text-white/60 leading-relaxed text-lg">
                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Service Terms</h2>
                        <p>
                            Dengan menggunakan layanan Atmo, Anda menyetujui ketentuan yang kami tetapkan dalam dokumen ini. Atmo menyediakan jasa konsultasi dan pengembangan perangkat lunak sesuai dengan kesepakatan tertulis.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Project Scope</h2>
                        <p>
                            Lingkup pekerjaan, biaya, dan jangka waktu pengerjaan akan ditentukan secara rinci dalam dokumen penawaran (Proposal) dan kontrak kerja yang disepakati oleh kedua belah pihak.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Intellectual Property</h2>
                        <p>
                            Kecuali disepakati lain, hak kekayaan intelektual atas hasil pekerjaan akan dialihkan sepenuhnya kepada klien setelah seluruh pembayaran diselesaikan.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Limitation of Liability</h2>
                        <p>
                            Atmo bertanggung jawab atas kualitas teknis sistem yang dikembangkan, namun tidak bertanggung jawab atas kerugian bisnis yang disebabkan oleh penggunaan sistem di luar spesifikasi yang disepakati.
                        </p>
                    </section>

                    <section>
                        <div className="p-8 rounded-2xl border border-white/10 bg-white/5 text-sm font-bold uppercase tracking-widest text-center">
                            Last Updated: January 2026
                        </div>
                    </section>
                </div>
            </div>
            <ContactFooter />
        </main>
    )
}
