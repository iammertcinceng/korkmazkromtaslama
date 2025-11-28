import fs from 'fs';
import path from 'path';

export async function getGalleryVideos(): Promise<string[]> {
    const videosDir = path.join(process.cwd(), 'public', 'videos');

    try {
        if (!fs.existsSync(videosDir)) {
            return [];
        }

        const files = await fs.promises.readdir(videosDir);

        // Return paths relative to public folder
        const validExtensions = /\.(mp4|webm|mov)$/i;

        return files
            .filter(file => validExtensions.test(file))
            .sort((a, b) => {
                const numA = parseInt(a.replace(/\D/g, '')) || 0;
                const numB = parseInt(b.replace(/\D/g, '')) || 0;
                return numA - numB;
            })
            .map(file => `/videos/${file}`);
    } catch (error) {
        console.error('Error reading videos directory:', error);
        return [];
    }
}
