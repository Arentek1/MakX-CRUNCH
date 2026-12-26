export interface CompressedImage {
  dataUrl: string;
  mimeType: 'image/webp' | 'image/jpeg' | 'image/png';
  byteSize: number;
  width: number;
  height: number;
}

const MAX_DIMENSION = 1280;
const TARGET_MAX_BYTES = 520_000;
const HARD_MAX_BYTES = 720_000;

export function compressImageFile(file: File): Promise<CompressedImage> {
  return new Promise((resolve, reject) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      reject(new Error('Please choose a JPEG, PNG, or WebP image file.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('That file could not be decoded as an image.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          const scale = MAX_DIMENSION / Math.max(width, height);
          width = Math.max(1, Math.round(width * scale));
          height = Math.max(1, Math.round(height * scale));
        }

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Browser canvas is unavailable for image optimization.'));
          return;
        }

        let currentWidth = width;
        let currentHeight = height;
        let mimeType: 'image/webp' | 'image/jpeg' = 'image/webp';
        let quality = 0.84;
        let dataUrl = '';

        for (let attempt = 0; attempt < 9; attempt += 1) {
          canvas.width = currentWidth;
          canvas.height = currentHeight;
          ctx.clearRect(0, 0, currentWidth, currentHeight);
          ctx.drawImage(img, 0, 0, currentWidth, currentHeight);

          dataUrl = canvas.toDataURL(mimeType, quality);
          if (!dataUrl.startsWith(`data:${mimeType};base64,`)) {
            mimeType = 'image/jpeg';
            dataUrl = canvas.toDataURL(mimeType, quality);
          }

          if (dataUrl.length <= TARGET_MAX_BYTES) {
            break;
          }

          if (quality > 0.56) {
            quality = Math.max(0.5, quality - 0.1);
          } else {
            currentWidth = Math.max(320, Math.round(currentWidth * 0.82));
            currentHeight = Math.max(320, Math.round(currentHeight * 0.82));
            quality = 0.72;
          }
        }

        if (dataUrl.length > HARD_MAX_BYTES) {
          reject(
            new Error(
              'Image is still too large after compression. Try a smaller file or paste a direct image URL.',
            ),
          );
          return;
        }

        resolve({
          dataUrl,
          mimeType,
          byteSize: dataUrl.length,
          width: currentWidth,
          height: currentHeight,
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
}
