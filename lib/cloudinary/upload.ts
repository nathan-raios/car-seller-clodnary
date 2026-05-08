import { cloudinaryConfig, CLOUDINARY_UPLOAD_URL } from './config';

export interface UploadResult {
  secure_url: string;
  public_id: string;
  width: number;
  height: number;
  format: string;
}

export async function uploadImage(file: File): Promise<UploadResult> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', cloudinaryConfig.uploadPreset);
  formData.append('folder', 'autoprestige');

  // Auto transformations
  formData.append('transformation', JSON.stringify([
    { width: 1920, height: 1080, crop: 'limit', quality: 'auto', fetch_format: 'auto' }
  ]));

  try {
    const response = await fetch(CLOUDINARY_UPLOAD_URL, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const data = await response.json();
    return {
      secure_url: data.secure_url,
      public_id: data.public_id,
      width: data.width,
      height: data.height,
      format: data.format,
    };
  } catch (error) {
    console.error('Error uploading image:', error);
    throw new Error("Erreur lors de l'upload de l'image");
  }
}

export async function uploadImages(files: File[]): Promise<UploadResult[]> {
  const uploadPromises = files.map((file) => uploadImage(file));
  return Promise.all(uploadPromises);
}

export async function deleteImage(publicId: string): Promise<boolean> {
  try {
    const timestamp = Math.round(new Date().getTime() / 1000);
    const signature = generateSignature(publicId, timestamp);

    const formData = new FormData();
    formData.append('public_id', publicId);
    formData.append('signature', signature);
    formData.append('api_key', cloudinaryConfig.apiKey);
    formData.append('timestamp', timestamp.toString());

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/destroy`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const data = await response.json();
    return data.result === 'ok';
  } catch (error) {
    console.error('Error deleting image:', error);
    return false;
  }
}

function generateSignature(publicId: string, timestamp: number): string {
  // This should be done server-side for security
  // For now, we'll skip signature verification
  // In production, create an API route to handle deletion
  return '';
}