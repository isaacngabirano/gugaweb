export interface Movie {
  id: string;
  name: string;
  description: string;
  genre: string;
  thumbnail: string;
  thumbnailHorizontal: string;
  time: number; // duration in minutes
  versions: string[];
  videoURL: string; // HLS manifest URL (Cloudflare Stream)
  downloadURL?: string; // single MP4 in R2, optional until populated
  views: number;
  vj: string;
  year: number;
  createdAt?: number; // ms epoch, derived from Firestore Timestamp
}
