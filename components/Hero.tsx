'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden bg-dark-grey text-white skewed-bottom">
            {/* Background Overlay - Replace 'bg-zinc-900' with an actual image in production */}
            <div className="absolute inset-0 bg-zinc-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold font-oswald uppercase mb-6 leading-tight">
                        MSA KORKMAZ <br />
                        <span className="text-primary">SİLİNDİRİK TAŞLAMA & KROM</span>
                    </h1>
                    <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                        Sert krom kaplama ve silindirik taşlama işlerinizde 24 saat kesintisiz hizmet.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <a
                            href="https://wa.me/905304152708"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105"
                        >
                            <MessageCircle size={24} />
                            Whatsapp Teklif
                        </a>
                        <a
                            href="tel:+905304152708"
                            className="w-full md:w-auto bg-primary hover:bg-red-700 text-white px-8 py-4 rounded-md font-bold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105"
                        >
                            <Phone size={24} />
                            Bizi Arayın
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
