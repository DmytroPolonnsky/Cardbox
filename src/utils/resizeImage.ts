export const MAX_AVATAR_INPUT_BYTES = 10 * 1024 * 1024; // 10 MB original file
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export class ImageValidationError extends Error {}

const loadImage = (file: File) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new ImageValidationError('This file could not be read as an image.'));
    };
    img.src = url;
  });

/**
 * Center-crops an image to a square, scales it down to `size`×`size`
 * and returns a compressed JPEG data URL (≈10–40 KB for 256px),
 * small enough to store directly in a Firestore document.
 */
export const resizeImageToSquare = async (file: File, size = 256, quality = 0.85) => {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new ImageValidationError('Please choose a JPG, PNG, WebP or GIF image.');
  }
  if (file.size > MAX_AVATAR_INPUT_BYTES) {
    throw new ImageValidationError('Image is too large. Maximum size is 10 MB.');
  }

  const img = await loadImage(file);
  const side = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - side) / 2;
  const sy = (img.naturalHeight - side) / 2;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new ImageValidationError('Your browser could not process this image.');

  // White background so transparent PNGs don't turn black in JPEG
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

  return canvas.toDataURL('image/jpeg', quality);
};
