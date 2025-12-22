'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface GalleryGridProps {
    images: string[];
}

// SEO-friendly alt text generator based on image name or index
const generateAltText = (src: string, index: number): string => {
    // Extract filename without extension
    const filename = src.split('/').pop()?.replace(/\.[^/.]+$/, '') || '';

    // Base keywords for SEO
    const keywords = [
        'Konya silindirik taşlama işlemi',
        'Sert krom kaplama örneği Konya',
        'CNC torna ile hassas işleme',
        'Hidrolik mil kromlama işlemi',
        'Polisaj ve honlama sonucu',
        'Endüstriyel taşlama makinesi',
        'Piston krom kaplama işlemi',
        'MSA Korkmaz atölye çalışması',
        'Hassas ölçü taşlama örneği',
        'Krom kaplama sonrası parça',
        'Silindir taşlama işlemi Konya',
        'Makine parçası imalatı'
    ];

    // Cycle through keywords based on index for variety
    const keywordIndex = index % keywords.length;
    return `${keywords[keywordIndex]} - MSA KORKMAZ atölyesi görsel ${index + 1}`;
};

export default function GalleryGrid({ images }: GalleryGridProps) {
    const [visibleCount, setVisibleCount] = useState(12);

    const handleShowAll = () => {
        setVisibleCount(images.length);
    };

    const visibleImages = images.slice(0, visibleCount);
    const hasMore = visibleCount < images.length;

    return (
        <div className="space-y-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <AnimatePresence>
                    {visibleImages.map((src, index) => (
                        <motion.div
                            key={src}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 aspect-square"
                        >
                            <Image
                                src={src}
                                alt={generateAltText(src, index)}
                                title={`MSA KORKMAZ - Konya Silindirik Taşlama ve Krom Kaplama - Görsel ${index + 1}`}
                                width={400}
                                height={400}
                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                loading={index < 8 ? 'eager' : 'lazy'}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {hasMore && (
                <div className="flex justify-center pt-8">
                    <button
                        onClick={handleShowAll}
                        className="group bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-bold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-primary/30"
                        aria-label={`Tüm ${images.length} görseli göster`}
                    >
                        <span>Devamını Göster ({images.length - visibleCount} görsel daha)</span>
                        <ChevronDown className="group-hover:translate-y-1 transition-transform" size={20} />
                    </button>
                </div>
            )}
        </div>
    );
}
