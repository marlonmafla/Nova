export interface ICloudinaryStore {
  cloudinaryUploadingImage: boolean;
  cloudinaryUploadImageError: string | null;

  cloudinaryUploadImage: (file: File, folder: string, public_id?: string) => Promise<string | null>;
  cloudinaryClearError: () => void;
}
