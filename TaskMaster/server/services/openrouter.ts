import axios from 'axios';
import { QuizAnswer } from '@shared/types/quiz';
import { RecommendationResponse } from '@shared/types/music';
import { formatPromptFromAnswers } from '@shared/utils/formatPrompt';

export class OpenRouterService {
  private apiKey: string;
  private baseUrl = 'https://openrouter.ai/api/v1/chat/completions';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async getMusicRecommendations(answers: QuizAnswer[]): Promise<RecommendationResponse> {
    try {
      const prompt = formatPromptFromAnswers(answers);
      
      const response = await axios.post(
        this.baseUrl,
        {
          model: "openai/gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          response_format: { type: "json_object" }
        },
        {
          headers: {
            "Authorization": `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": process.env.REPLIT_DOMAINS?.split(',')[0] || "http://localhost:5000",
            "X-Title": "TuneMatch - AI Music Recommender"
          }
        }
      );

      const content = response.data.choices[0].message.content;
      const parsedResponse = JSON.parse(content);
      
      return {
        personalityDescription: parsedResponse.personalityDescription,
        recommendations: parsedResponse.recommendations.map((rec: any) => ({
          ...rec,
          albumImageUrl: this.generateAlbumImageUrl(rec.genre)
        }))
      };
    } catch (error) {
      console.error('OpenRouter API error:', error);
      throw new Error('Failed to generate music recommendations. Please check your API key and try again.');
    }
  }

  private generateAlbumImageUrl(genre: string): string {
    // Generate appropriate Unsplash images based on genre
    const genreImageMap: Record<string, string> = {
      'electronic': 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
      'pop': 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
      'rock': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
      'indie': 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
      'folk': 'https://images.unsplash.com/photo-1452723312111-3a7d0db0e024?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
      'jazz': 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'
    };

    const lowerGenre = genre.toLowerCase();
    for (const [key, url] of Object.entries(genreImageMap)) {
      if (lowerGenre.includes(key)) {
        return url;
      }
    }
    
    // Default image for unknown genres
    return 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400';
  }
}
