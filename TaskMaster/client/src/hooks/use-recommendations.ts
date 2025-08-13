import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { QuizAnswer } from '@shared/types/quiz';
import { RecommendationResponse } from '@shared/types/music';

export function useRecommendations() {
  return useMutation({
    mutationFn: async (answers: QuizAnswer[]): Promise<RecommendationResponse> => {
      const response = await apiRequest('POST', '/api/recommendations', { answers });
      return response.json();
    }
  });
}
