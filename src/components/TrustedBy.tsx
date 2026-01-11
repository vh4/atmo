export default function TrustedBy() {
    const brands = ["Acme Corp", "GlobalTech", "Nebula", "Circle AI", "Fox Hub", "T-Systems"];

    return (
        <section className="py-12 border-y border-white/5 bg-deep-navy/50">
            <div className="container mx-auto px-6 text-center">
                <p className="text-sm font-medium text-white/40 mb-8 uppercase tracking-wider">
                    Telah dipercaya oleh 50+ Perusahaan & Startup
                </p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {brands.map((brand) => (
                        <span key={brand} className="text-xl md:text-2xl font-bold font-sans text-white hover:text-electric-blue transition-colors cursor-default">
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
