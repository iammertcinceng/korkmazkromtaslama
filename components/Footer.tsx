'use client';

import { useState } from 'react';
import { Info, ChevronRight } from 'lucide-react';
import DetailModal from './DetailModal';

export default function Footer() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <footer className="bg-black text-white py-12 border-t border-white/10">
                <div className="container mx-auto px-4">
                    {/* Modal Trigger Button */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="group flex items-center gap-3 bg-gradient-to-r from-primary/90 to-red-700 hover:from-primary hover:to-red-600 text-white px-6 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/30"
                        >
                            <Info size={22} />
                            <span>Teknik Detaylar ve Hizmet Bilgileri</span>
                            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Links Row */}
                    <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 mb-6">
                        <a href="#services" className="hover:text-primary transition-colors">Hizmetlerimiz</a>
                        <a href="#gallery" className="hover:text-primary transition-colors">Galeri</a>
                        <a href="#videos" className="hover:text-primary transition-colors">Videolar</a>
                        <a href="#contact" className="hover:text-primary transition-colors">İletişim</a>
                    </div>

                    {/* Copyright */}
                    <div className="text-center">
                        <p className="text-gray-500 text-sm">
                            &copy; {new Date().getFullYear()} MSA KORKMAZ Silindirik Taşlama ve Sert Krom. Tüm hakları saklıdır.
                        </p>
                        <p className="text-gray-600 text-xs mt-2">
                            Kaplamacılar Sanayi Sitesi, Karatay, Konya
                        </p>
                    </div>
                </div>
            </footer>

            {/* Detail Modal */}
            <DetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
