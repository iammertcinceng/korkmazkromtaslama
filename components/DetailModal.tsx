'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Phone, Clock, MapPin, Users, Cog, Target, Wrench, Factory } from 'lucide-react';

interface DetailModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DetailModal({ isOpen, onClose }: DetailModalProps) {
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Close on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
                    >
                        {/* Modal Content */}
                        <div className="bg-gradient-to-b from-zinc-900 to-black text-white w-full max-w-4xl max-h-[90vh] md:max-h-[85vh] rounded-t-3xl md:rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                            {/* Header */}
                            <div className="sticky top-0 bg-gradient-to-r from-primary/90 to-red-700/90 backdrop-blur-md p-4 md:p-6 flex items-center justify-between z-10">
                                <div>
                                    <h2 className="text-xl md:text-2xl font-bold font-oswald text-white">
                                        Teknik Özellikler ve Hizmet Detayları
                                    </h2>
                                    <p className="text-white/80 text-sm mt-1">MSA KORKMAZ - 30 Yıllık Tecrübe</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                                    aria-label="Kapat"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Scrollable Content */}
                            <div className="overflow-y-auto max-h-[calc(90vh-80px)] md:max-h-[calc(85vh-100px)] p-4 md:p-6 space-y-8">

                                {/* Silindirik Taşlama */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Target size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Silindirik Taşlama Hizmetleri</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-3">
                                        Konya'da hassas silindirik taşlama işlemleri. Abdullah Korkmaz ve Muammer Korkmaz
                                        yönetiminde 30 yıllık tecrübe ile mikron seviyesinde yüzey kalitesi.
                                        Endüstriyel torna ve silindirik taşlama makinalarımızla 7/24 hizmet.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Kaplamacılar sanayi bölgesinde merkezli atölyemizde, uzman ekibimizle hassas ölçü taşlama hizmeti. Acil teknik hizmet ve
                                        24 saat kesintisiz destek. Silindirik taşlama fiyatları,
                                        hassas taşlama çözümleri, otomotiv yedek parça taşlama.
                                    </p>
                                </section>

                                {/* Sert Krom Kaplama */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Cog size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Sert Krom Kaplama Çözümleri</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-3">
                                        Endüstriyel sert krom kaplama hizmetleri. Yüksek aşınma direnci ve korozyon koruması.
                                        Korkmaz ailesi olarak krom kaplama sektöründe lider konumdayız.
                                        Konya ve çevre illere hizmet sunuyoruz. Sert krom kaplama fiyatları,
                                        piston krom kaplama, hidrolik mil kromlama, kalıp krom kaplama.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Hard krom kaplama, krom kaplama atölyesi, krom kaplama firmaları Konya,
                                        endüstriyel kromlama hizmetleri. Krom kaplama kalınlık seçenekleri,
                                        parlak krom kaplama, mat krom kaplama uygulamaları.
                                    </p>
                                </section>

                                {/* Torna ve Makine İmalatı */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Wrench size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Torna ve Makine İmalatı</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-3">
                                        Her türlü makine parçası imalatı ve revizyonu. İbrahim Korkmaz yönetimindeki
                                        torna bölümümüzde hassas işçilik. Kaplamacılar sanayi bölgesinde
                                        modern tezgahlarımızla kaliteli üretim. CNC torna hizmetleri,
                                        otomasyon torna, hassas torna imalat.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        CNC torna alım satım, ikinci el CNC tezgahları, torna makinesi fiyatları,
                                        CNC torna programlama, CNC torna operatörü. Torna tezgahı bakımı,
                                        torna takımları, torna uçları, torna kesici takımlar.
                                        Takım tezgahı imalatı, makine mühendislik hizmetleri.
                                    </p>
                                </section>

                                {/* CNC Makine ve Tezgah */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Factory size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">CNC Makine ve Tezgah Hizmetleri</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-3">
                                        CNC tezgahları satış ve servis. Mazak CNC, DMG Mori, Haas CNC,
                                        Fanuc CNC, Siemens CNC sistemleri. CNC milling, CNC freze,
                                        CNC router, CNC laser kesim. CNC makine bakım onarım,
                                        CNC teknik servis Konya.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        İkinci el CNC tezgahları alım satım. CNC torna fiyatları,
                                        CNC milling makineleri, CNC iş merkezi, CNC otomasyon.
                                        Endüstriyel CNC çözümleri, CNC programlama hizmetleri,
                                        CAD CAM destek, Solidworks hizmetleri.
                                    </p>
                                </section>

                                {/* Polisaj ve Honlama */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Target size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Polisaj ve Honlama İşlemleri</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-3">
                                        Profesyonel polisaj ve honlama ile yüzey pürüzsüzlüğü. İbrahim Korkmaz
                                        liderliğindeki polisaj ekibimizle parlak ve pürüzsüz yüzeyler.
                                        Endüstriyel standartlarda kalite. Honlama makinesi,
                                        silindir honlama, honlama taşları, superfinishing.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Yüzey pürüzsüzlüğü ölçümü, parlaklık ölçüm, Ra değerleri,
                                        yüzey kalite kontrolü. Ayna parlatma, metal parlatma,
                                        paslanmaz polisaj, alüminyum polisaj hizmetleri.
                                    </p>
                                </section>

                                {/* Teknik Özellikler */}
                                <section className="bg-gradient-to-br from-primary/10 to-red-900/10 rounded-xl p-4 md:p-6 border border-primary/30">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Cog size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Teknik Özellikler ve Kapasite</h3>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {[
                                            'Hassas silindirik taşlama: ±0.001mm tolerans',
                                            'Sert krom kaplama: 25-1000 mikron kalınlık',
                                            'CNC torna otomasyonu - Mazak, DMG, Haas',
                                            'CNC milling - 3 eksen, 4 eksen, 5 eksen',
                                            'Polisaj: Ra 0.1μm yüzey kalitesi',
                                            '7/24 acil teknik servis',
                                            'Kaplamacılar sanayi merkezi - 2000m² atölye',
                                            'Maksimum çap işleme: Ø500mm',
                                            'Maksimum uzunluk: 3000mm',
                                            'Hidrolik basınç testi',
                                            'Kalite kontrol ve ölçüm cihazları',
                                            'CMM koordinat ölçüm makinası',
                                            'Profil projektör'
                                        ].map((item, index) => (
                                            <div key={index} className="flex items-start gap-2 text-gray-300">
                                                <ChevronRight size={16} className="text-primary mt-1 flex-shrink-0" />
                                                <span className="text-sm">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Bölgesel Hizmetler */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <MapPin size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Bölgesel Hizmetler</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-3">
                                        Konya merkezli hizmetimizle Kaplamacılar sanayi başta olmak üzere
                                        tüm sanayi bölgelerine acil teknik destek. Abdullah Korkmaz ve
                                        Muammer Korkmaz tecrübesi ile güvenilir hizmet.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {['Selçuklu', 'Karatay', 'Meram', 'Beyşehir', 'Ereğli', 'Akşehir', 'Seydişehir', 'Çumra', 'Karapınar'].map((il, index) => (
                                            <span key={index} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
                                                {il}
                                            </span>
                                        ))}
                                    </div>
                                </section>

                                {/* Sektörel Çözümler */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-primary/20 rounded-lg">
                                            <Factory size={24} className="text-primary" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Sektörel Çözümler</h3>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed mb-3">
                                        Otomotiv sanayi: motor blokları, pistonlar, krank milleri,
                                        subaplar, yakıt pompaları, hidrolik sistemler.
                                        Tarım makinaları: traktör parçaları, biçerdöver parçaları,
                                        sulama sistemleri. Endüstriyel makinalar: pompa milleri,
                                        valf gövdeleri, silindirler, rulman yuvaları.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Gıda sanayi makinaları, medikal cihaz parçaları,
                                        savunma sanayi komponentleri, enerji sektörü parçaları.
                                        Özel imalat projeleri, prototip üretim,
                                        seri üretim çözümleri. Makine modernizasyonu,
                                        teknoloji yükseltme, verimlilik artırma.
                                    </p>
                                </section>

                                {/* Ekibimiz */}
                                <section className="bg-gradient-to-br from-secondary/20 to-blue-900/20 rounded-xl p-4 md:p-6 border border-secondary/30">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-secondary/20 rounded-lg">
                                            <Users size={24} className="text-blue-400" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">Ekibimiz</h3>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {[
                                            { name: 'İbrahim Korkmaz', role: 'Kurucu' },
                                            { name: 'Abdullah Korkmaz', role: 'Teknik Yönetici' },
                                            { name: 'Muammer Korkmaz', role: 'Üretim Yöneticisi' },
                                        ].map((person, index) => (
                                            <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10 text-center">
                                                <h4 className="font-bold text-white">{person.name}</h4>
                                                <p className="text-primary text-sm">{person.role}</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* İletişim */}
                                <section className="bg-white/5 rounded-xl p-4 md:p-6 border border-white/10">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-green-500/20 rounded-lg">
                                            <Phone size={24} className="text-green-500" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold font-oswald text-white">İletişim ve Teknik Destek</h3>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex items-center gap-3 text-gray-300">
                                            <Clock size={18} className="text-primary" />
                                            <span>7/24 Acil Teknik Destek</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-300">
                                            <MapPin size={18} className="text-primary" />
                                            <span>Kaplamacılar Sanayi, Konya</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                                        WhatsApp destek hattı, telefon ile teknik danışmanlık,
                                        yerinde servis hizmetleri, acil müdahale ekibi.
                                        Ücretsiz keşif ve teklif, proje bazlı çözümler,
                                        uzun vadeli hizmet sözleşmeleri.
                                    </p>
                                </section>

                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
