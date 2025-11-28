'use client';

import { motion } from 'framer-motion';
import { Layers, Hammer, Wrench, Sparkles } from 'lucide-react';

const services = [
    {
        title: 'Silindirik Taşlama',
        description: 'Hassas silindirik taşlama işlemleri ile mikron seviyesinde yüzey kalitesi ve ölçü tamlığı sağlıyoruz.',
        icon: Layers,
    },
    {
        title: 'Sert Krom Kaplama',
        description: 'Yüksek aşınma direnci ve korozyon koruması için endüstriyel standartlarda sert krom kaplama.',
        icon: Sparkles,
    },
    {
        title: 'Torna İşleri',
        description: 'Her türlü makine parçası imalatı, revizyonu ve talaşlı imalat çözümleri.',
        icon: Wrench,
    },
    {
        title: 'Polisaj & Honlama',
        description: 'Yüzey pürüzsüzlüğü ve parlaklık için profesyonel polisaj ve honlama işlemleri.',
        icon: Hammer,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-light-grey relative -mt-16 z-0 pt-32 pb-32">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-oswald uppercase text-secondary mb-4">Hizmetlerimiz</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-lg shadow-lg border-b-4 border-transparent hover:border-primary transition-all duration-300 group hover:-translate-y-2"
                        >
                            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold font-oswald mb-3 text-secondary">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
