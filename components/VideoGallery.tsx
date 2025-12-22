import { getGalleryVideos } from '@/lib/get-videos';

// SEO-friendly title generator for videos
const generateVideoTitle = (index: number): string => {
    const titles = [
        'Silindirik taşlama işlemi - MSA KORKMAZ Konya',
        'Sert krom kaplama süreci - Endüstriyel kalite',
        'CNC torna hassas işleme - Konya atölyesi',
        'Hidrolik mil kromlama - MSA KORKMAZ',
        'Polisaj ve honlama işlemi - Profesyonel hizmet',
        'Makine parçası imalatı - Konya sanayi',
        'Piston krom kaplama - Endüstriyel çözümler',
        'Taşlama makinesi çalışması - MSA KORKMAZ',
        'Krom kaplama atölyesi - Konya Karatay',
        'Hassas ölçü işleme - CNC teknolojisi',
        'Metal işleme süreci - Kaplamacılar sanayi',
        'Endüstriyel taşlama - 7/24 hizmet'
    ];
    return titles[index % titles.length];
};

export default async function VideoGallery() {
    const videos = await getGalleryVideos();

    if (videos.length === 0) {
        return null;
    }

    return (
        <section id="videos" className="py-24 bg-gray-50" aria-label="MSA KORKMAZ Çalışma Videoları">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-oswald uppercase text-secondary mb-4">Çalışma Videolarımız</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Konya Kaplamacılar Sanayi'deki atölyemizde silindirik taşlama, sert krom kaplama ve CNC torna işlemlerinden kısa kesitler.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {videos.map((src, index) => (
                        <figure
                            key={index}
                            className="relative rounded-xl overflow-hidden shadow-lg bg-black aspect-square group m-0"
                        >
                            <video
                                src={src}
                                title={generateVideoTitle(index)}
                                aria-label={generateVideoTitle(index)}
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                                autoPlay
                                muted
                                loop
                                playsInline
                                controlsList="nodownload"
                                preload="metadata"
                            />
                            <figcaption className="sr-only">
                                {generateVideoTitle(index)}
                            </figcaption>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
