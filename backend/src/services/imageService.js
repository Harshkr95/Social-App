import { isCloudinaryConfigured } from '../config/env.js';
import {
  deleteFromCloudinary,
  uploadBufferToCloudinary,
} from '../config/cloudinary.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Upload an image buffer to Cloudinary when configured.
 * Falls back to a size-capped data URI in non-production environments
 * so local development works before Cloudinary credentials are added.
 */
export const uploadImageFile = async (file, folder = '3w-social-app/posts') => {
  if (!file) {
    return { url: '', publicId: '' };
  }

  if (isCloudinaryConfigured()) {
    try {
      return await uploadBufferToCloudinary(file.buffer, folder);
    } catch (error) {
      const detail =
        error?.message || error?.error?.message || 'Unknown Cloudinary error';
      console.error('Cloudinary upload failed:', detail);
      if (error?.http_code === 401 || error?.error?.http_code === 401) {
        throw new ApiError(
          502,
          `Image upload configuration error: ${detail}. Please verify your Cloudinary credentials in backend/.env.`
        );
      }
      if (error?.http_code === 403 || error?.error?.http_code === 403) {
        throw new ApiError(
          502,
          `Cloudinary rejected the upload (403 Forbidden). Check that your API key has upload/create permissions and your Cloudinary account email is verified.`
        );
      }
      throw new ApiError(502, `Image upload failed: ${detail}`);
    }
  }

  // Fallback for local testing when Cloudinary keys are not yet configured
  if (file.size > 2 * 1024 * 1024) {
    throw new ApiError(
      400,
      'Image exceeds 2 MB local fallback limit. Configure Cloudinary credentials for larger uploads.'
    );
  }

  console.warn(
    'Cloudinary credentials not configured; storing uploaded image as a compact data URL.'
  );
  return {
    url: `data:${file.mimetype};base64,${file.buffer.toString('base64')}`,
    publicId: '',
  };
};

export const removeImageAsset = async (publicId) => {
  if (!publicId) return;
  await deleteFromCloudinary(publicId);
};
