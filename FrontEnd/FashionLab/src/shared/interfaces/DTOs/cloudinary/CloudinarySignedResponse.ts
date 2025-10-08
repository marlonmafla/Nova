export interface CloudinarySignedResponse {
  timestamp: number;
  signature: string;
  api_key: string;
  cloud_name: string;
  folder: string;
  public_id?: string;
}
