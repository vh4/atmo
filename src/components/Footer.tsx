import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-deep-navy border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold text-pure-white mb-4 block">
                            TechSolutions
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Mitra teknologi terpercaya untuk transformasi digital perusahaan Anda.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Layanan</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">System Management</Link></li>
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">FnB & POS</Link></li>
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">AI Chatbot</Link></li>
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">Accounting</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Perusahaan</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">Tentang Kami</Link></li>
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">Karir</Link></li>
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-electric-blue transition-colors">Kontak</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Hubungi Kami</h4>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-electric-blue shrink-0" />
                                <span>Jakarta Selatan, Indonesia</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-electric-blue shrink-0" />
                                <span>hello@techsolutions.id</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-electric-blue shrink-0" />
                                <span>+62 812 3456 7890</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 text-center text-sm text-white/40">
                    <p>&copy; {new Date().getFullYear()} TechSolutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
