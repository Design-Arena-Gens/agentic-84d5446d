export type MovieQuality = {
  label: string;
  resolution: string;
  bitrate: string;
  audio: string;
  streamUrl: string;
  downloadUrl?: string;
};

export type Movie = {
  id: number;
  tmdbId: number;
  title: string;
  overview: string;
  rating: number;
  releaseDate: string;
  runtime: number | null;
  genres: string[];
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string;
  tagLine?: string;
  quality: MovieQuality[];
  score?: number;
  cast?: { id: number; name: string; character: string; profileUrl?: string }[];
};

export type MoviesResponse = {
  category: string;
  fetchedAt: string;
  movies: Movie[];
};
