export interface MusicRecommendation {
  title: string;
  artist: string;
  youtubeUrl: string;
  genre: string;
  duration: string;
  description: string;
  rating: number;
  albumImageUrl?: string;
}

export interface RecommendationResponse {
  personalityDescription: string;
  recommendations: MusicRecommendation[];
}
