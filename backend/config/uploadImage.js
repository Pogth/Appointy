import fs from 'fs/promises';
import { v2 as cloudinary } from 'cloudinary';
import { cloudinaryEnabled } from './cloudinary.js';

const MAX_INLINE_BYTES = 1024 * 1024;

// Uploads to Cloudinary when configured; otherwise stores a small image inline as a data URL.
const uploadImage = async (file) => {
    if (cloudinaryEnabled()) {
        const result = await cloudinary.uploader.upload(file.path, { resource_type: 'image' });
        return result.secure_url;
    }
    if (file.size > MAX_INLINE_BYTES) {
        throw new Error('Image too large (max 1 MB)');
    }
    if (!file.mimetype?.startsWith('image/')) {
        throw new Error('Only image files are allowed');
    }
    const data = await fs.readFile(file.path);
    return `data:${file.mimetype};base64,${data.toString('base64')}`;
};

export default uploadImage;
