// Shared
import { CloudinarySignedResponse } from '@/shared/interfaces/DTOs/cloudinary/CloudinarySignedResponse';
import { CloudinaryUploadResult } from '@/shared/interfaces/DTOs/cloudinary/CloudinaryUploadResult';
import { sendDataService } from '@/shared/services/sendDataService';

export async function uploadToCloudinaryService(
  file: File,
  signedResponse: CloudinarySignedResponse
): Promise<CloudinaryUploadResult> {
  const { timestamp, signature, api_key, cloud_name, folder, public_id } = signedResponse;

  const formData = new FormData();
  formData.append('file', file);
  formData.append('api_key', api_key);
  formData.append('timestamp', timestamp.toString());
  formData.append('signature', signature);
  formData.append('folder', folder);

  if (public_id) {
    formData.append('public_id', public_id);
  }

  const cloudinaryUploadUrl = `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`;

  try {
    return await sendDataService<CloudinaryUploadResult>(cloudinaryUploadUrl, formData, true);
  } catch (error) {
    throw error;
  }
}
