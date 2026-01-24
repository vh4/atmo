"use client"

import { Navbar } from "@/components/layout/navbar"
import { ContactFooter } from "@/components/sections/contact-footer"

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
            <Navbar />
            <div className="container max-w-4xl mx-auto px-4 pt-32 pb-20">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-12">
                    Privacy Policy
                </h1>

                <div className="space-y-12 text-white/60 leading-relaxed text-lg">
                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Introduction</h2>
                        <p>
                            Di Atmo, kami sangat menghargai privasi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda saat menggunakan layanan kami.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Data Collection</h2>
                        <p>
                            Kami mengumpulkan informasi yang Anda berikan secara langsung kepada kami, seperti saat Anda menghubungi kami via WhatsApp atau email untuk konsultasi proyek. Data ini mencakup nama, alamat email, dan nomor telepon.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Use of Information</h2>
                        <p>
                            Informasi yang kami kumpulkan digunakan semata-mata untuk berkomunikasi dengan Anda mengenai kebutuhan proyek Anda dan memberikan layanan konsultasi teknologi yang optimal.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Data Security</h2>
                        <p>
                            Kami mengimplementasikan langkah-langkah keamanan teknis dan organisasi untuk melindungi data Anda dari akses yang tidak sah atau pengungkapan.
                        </p>
                    </section>

                    <section>
                        <div className="p-8 rounded-2xl border border-white/10 bg-white/5 italic">
                            Data Anda adalah milik Anda. Kami tidak akan pernah menjual informasi pribadi Anda kepada pihak ketiga manapun.
                        </div>
                    </section>
                </div>
            </div>
            <ContactFooter />
        </main>
    )
}
