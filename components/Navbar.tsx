'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Hizmetler', href: '#services' },
        { name: 'Galeri', href: '#gallery' },
        { name: 'İletişim', href: '#contact' },
    ];

    return (
        <nav
            className={clsx(
                'fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ease-in-out',
                isScrolled ? 'bg-black/90 backdrop-blur-md py-2' : 'bg-transparent py-4'
            )}
        >
            <div className="container mx-auto px-4 flex justify-between items-center text-white">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-3"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                >
                    <div className="relative w-24 h-7 md:w-53 md:h-16 bg-white/95 shadow-lg shadow-white/10">
                        <Image
                            src="/logo.svg"
                            alt="MSA Korkmaz Logo"
                            fill
                            className="object-fill"
                            priority
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl md:text-2xl font-bold font-oswald tracking-wider uppercase leading-none">MSA KORKMAZ</span>
                        <span className="text-xs md:text-sm text-gray-300 font-light tracking-widest">SİLİNDİR TAŞLAMA & KROM</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-white/80 hover:text-primary transition-colors font-medium"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="tel:+905304152708"
                        className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded-md font-bold transition-colors flex items-center gap-2"
                    >
                        <Phone size={18} />
                        0530 415 27 08
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-black/95 border-t border-white/10 md:hidden flex flex-col items-center py-8 space-y-6"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-xl text-white/90 hover:text-primary font-oswald uppercase tracking-wide"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:+905304152708"
                            className="bg-primary text-white px-8 py-3 rounded-md font-bold text-lg flex items-center gap-2"
                        >
                            <Phone size={20} />
                            Hemen Ara
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
