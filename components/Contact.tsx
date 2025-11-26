'use client';

import { Phone, MessageCircle, MapPin, Instagram, Mail, Facebook } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-dark-grey text-white relative skewed-top overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-oswald uppercase mb-4">İletişim & Konum</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Team Area */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-oswald uppercase mb-6 border-l-4 border-primary pl-4">İletişim Bilgileri</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Person 1 */}
                            <div className="bg-white text-secondary p-6 rounded-lg shadow-lg relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:bg-primary/20"></div>
                                <h4 className="text-xl font-bold font-oswald mb-1">Abdullah Korkmaz</h4>
                                <p className="text-sm text-gray-500 mb-4">Yetkili</p>
                                <div className="space-y-3">
                                    <a href="tel:+905304152708" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                                        <Phone size={16} />
                                        0530 415 27 08
                                    </a>
                                    <a href="https://wa.me/905304152708" className="flex items-center gap-2 text-sm text-green-600 hover:text-green-700 transition-colors font-medium">
                                        <MessageCircle size={16} />
                                        Whatsapp
                                    </a>
                                </div>
                            </div>

                            {/* Person 2 */}
                            <div className="bg-white text-secondary p-6 rounded-lg shadow-lg relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full -mr-8 -mt-8 transition-all group-hover:bg-primary/20"></div>
                                <h4 className="text-xl font-bold font-oswald mb-1">Muammer Korkmaz</h4>
                                <p className="text-sm text-gray-500 mb-4">Yetkili</p>
                                <div className="space-y-3">
                                    <a href="tel:+905323903108" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                                        <Phone size={16} />
                                        0532 390 31 08
                                    </a>
                                    <a href="https://wa.me/905323903108" className="flex items-center gap-2 text-sm text-green-600 hover:text-green-700 transition-colors font-medium">
                                        <MessageCircle size={16} />
                                        Whatsapp
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/10">
                            <div className="flex flex-col gap-6">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-primary mt-1 shrink-0" size={24} />
                                    <div>
                                        <h5 className="font-bold text-lg mb-1">Atölye Adresi</h5>
                                        <p className="text-gray-400">
                                            Fevzi Çakmak Mahallesi, 10768. Sokak,<br />
                                            L Blok No: 28F, D:G<br />
                                            42000 Karatay / KONYA
                                        </p>
                                        <p className="text-green-400 text-sm mt-2 font-bold flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                            7/24 AÇIK
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-6 text-sm md:text-base">
                                    <a href="mailto:korkmazkromtaslama@gmail.com" className="flex items-center gap-2 text-white hover:text-primary transition-colors">
                                        <Mail size={20} />
                                        korkmazkromtaslama@gmail.com
                                    </a>

                                    <a href="https://instagram.com/korkmazkromtaslama" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-primary transition-colors">
                                        <Instagram size={20} />
                                        @korkmazkromtaslama
                                    </a>

                                    <a href="https://facebook.com/korkmazkromtaslama" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-primary transition-colors">
                                        <Facebook size={20} />
                                        MSA Korkmaz Krom
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Area */}
                    <div className="h-full min-h-[300px] bg-gray-800 rounded-lg overflow-hidden shadow-xl border border-white/10">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3148.686567845684!2d32.5475!3d37.9256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d08f7a55555555%3A0x5555555555555555!2sFevzi%20%C3%87akmak%2C%2010768.%20Sk.%20No%3A28%2C%2042050%20Karatay%2FKonya!5e0!3m2!1str!2str!4v1625000000000!5m2!1str!2str"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '100%' }}
                            allowFullScreen={true}
                            loading="lazy"
                            className="w-full h-full aspect-video"
                            title="MSA Korkmaz Konum"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
