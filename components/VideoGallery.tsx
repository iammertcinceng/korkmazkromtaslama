import { getGalleryVideos } from '@/lib/get-videos';

export default async function VideoGallery() {
    const videos = await getGalleryVideos();

    if (videos.length === 0) {
        return null;
    }

    return (
        <section id="videos" className="py-24 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold font-oswald uppercase text-secondary mb-4">Çalışma Videolarımız</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Atölyemizdeki çalışma süreçlerinden kısa kesitler.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {videos.map((src, index) => (
                        <div key={index} className="relative rounded-xl overflow-hidden shadow-lg bg-black aspect-square group">
                            <video
                                src={src}
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                                autoPlay
                                muted
                                loop
                                playsInline
                                controlsList="nodownload"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
