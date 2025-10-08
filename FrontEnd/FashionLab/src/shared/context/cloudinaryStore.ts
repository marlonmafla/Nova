// Zustand
import { create } from 'zustand';
// Shared
import { ICloudinaryStore } from '@/shared/interfaces/context/ICloudinaryStore';
import { sendDataService } from '@/shared/services/sendDataService';
import { CloudinarySignedResponse } from '@/shared/interfaces/DTOs/cloudinary/CloudinarySignedResponse';
import { uploadToCloudinaryService } from '@/shared/services/uploadToCloudinaryService';

const baseUrl: string = 'http://127.0.0.1:5000/api/v1';

export const cloudinaryStore = create<ICloudinaryStore>(set => ({
  cloudinaryUploadingImage: false,
  cloudinaryUploadImageError: null,

  cloudinaryUploadImage: async (file: File, folder: string, public_id?: string) => {
    set({ cloudinaryUploadingImage: true, cloudinaryUploadImageError: null });
    try {
      const signedResponse = await sendDataService<CloudinarySignedResponse>(
        `${baseUrl}/SignUpload`,
        { folder }
      );
      console.log(public_id);

      const cloudinaryResult = await uploadToCloudinaryService(file, signedResponse);

      return cloudinaryResult.secure_url;
    } catch (error: any) {
      set({ cloudinaryUploadImageError: error.message });
      return null;
    } finally {
      set({ cloudinaryUploadingImage: false });
    }
  },
  cloudinaryClearError: async () => set({ cloudinaryUploadImageError: null }),
}));
