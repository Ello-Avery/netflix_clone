export type MediaItem = {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  // TV show fields
  name?: string;
  first_air_date?: string;
};

export type MediaContextType = {
  media: Record<string, MediaItem[]>;
  fetchMedia: (
    endpoint: string,
    category: string,
    limit?: number,
  ) => Promise<void>;
  loading: boolean;
};

export interface GalleryProps {
  id: string;
  name: string;
  apiUrl: string;
  length: number;
}
