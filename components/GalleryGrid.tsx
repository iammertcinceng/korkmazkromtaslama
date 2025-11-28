'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface GalleryGridProps {
    images: string[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
    const [visibleCount, setVisibleCount] = useState(12);

    const showMore = () => {
        setVisibleCount((prev) => prev + 12); // Load 12 more, or show all? User said "sonra devamını göster diyelim... hepsi açılsın gözüksün" (show all when clicked).
        // Actually user said: "12 tane gösterilsin sonrası için devamını göster butonu olsun en altta ona basınca da hepsi açılsın gözüksün."
        // So clicking it should show ALL remaining images.
        // I will set visibleCount to images.length.
    };

    const handleShowAll = () => {
        setVisibleCount(images.length);
    };

    const visibleImages = images.slice(0, visibleCount);
    const hasMore = visibleCount < images.length;

    return (
        <div className="space-y-12">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                <AnimatePresence>
                    {visibleImages.map((src, index) => (
                        <motion.div
                            key={src} // Assuming src is unique enough, or use index if needed but src is better for keys if unique
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="break-inside-avoid overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                        >
                            <Image
                                src={src}
                                alt={`Atölye Görseli ${index + 1}`}
                                width={800} // Use a reasonable width
                                height={600} // Aspect ratio will be handled by w-full h-auto
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="w-full h-auto hover:scale-105 transition-transform duration-500"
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
                    >
                        <span>Devamını Göster</span>
                        <ChevronDown className="group-hover:translate-y-1 transition-transform" size={20} />
                    </button>
                </div>
            )}
        </div>
    );
}
