import Image from 'next/image';
import { getGalleryImages } from '@/lib/get-images';

export default async function Gallery() {
    const images = await getGalleryImages();

    return (
        <section id="gallery" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-oswald uppercase text-secondary mb-4">Atölyemizden Kareler</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                </div>

                {images.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                        <p className="text-gray-500 text-lg">Görseller yükleniyor...</p>
                        <p className="text-sm text-gray-400 mt-2">(public/gallery klasörüne görsel ekleyiniz)</p>
                    </div>
                ) : (
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                        {images.map((src, index) => (
                            <div key={index} className="break-inside-avoid overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                                <Image
                                    src={src}
                                    alt={`Atölye Görseli ${index + 1}`}
                                    width={0}
                                    height={0}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="w-full h-auto hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
