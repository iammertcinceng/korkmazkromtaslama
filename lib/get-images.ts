import fs from 'fs';
import path from 'path';

export async function getGalleryImages(): Promise<string[]> {
    const galleryDir = path.join(process.cwd(), 'public', 'gallery');

    try {
        if (!fs.existsSync(galleryDir)) {
            return [];
        }

        const files = await fs.promises.readdir(galleryDir);

        // Return paths relative to public folder (e.g., '/gallery/1.jpg')
        const validExtensions = /\.(jpg|jpeg|png|webp)$/i;

        return files
            .filter(file => validExtensions.test(file))
            .sort((a, b) => {
                // Extract numbers from filenames like "gallery_1.jpg"
                const numA = parseInt(a.replace(/\D/g, '')) || 0;
                const numB = parseInt(b.replace(/\D/g, '')) || 0;
                return numA - numB;
            })
            .map(file => `/gallery/${file}`);
    } catch (error) {
        console.error('Error reading gallery directory:', error);
        return [];
    }
}
