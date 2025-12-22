import Image from 'next/image';
import { getGalleryImages } from '@/lib/get-images';
import GalleryGrid from './GalleryGrid';

export default async function Gallery() {
    const images = await getGalleryImages();

    return (
        <section id="gallery" className="py-24 bg-white" aria-label="MSA KORKMAZ Atölye Görselleri">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-oswald uppercase text-secondary mb-4">Atölyemizden Kareler</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Konya Karatay'daki modern atölyemizde silindirik taşlama, sert krom kaplama ve CNC torna işlemlerimizden görüntüler.
                    </p>
                </div>

                {images.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                        <p className="text-gray-500 text-lg">Görseller yükleniyor...</p>
                    </div>
                ) : (
                    <GalleryGrid images={images} />
                )}
            </div>
        </section>
    );
}
