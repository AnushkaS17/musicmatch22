import { QuizAnswer } from "../types/quiz";
import { QUIZ_QUESTIONS } from "../constants/questions";

export function formatPromptFromAnswers(answers: QuizAnswer[]): string {
  const personalityProfile = answers.map(answer => {
    const question = QUIZ_QUESTIONS.find(q => q.id === answer.questionId);
    const option = question?.options.find(o => o.value === answer.selectedValue);
    return `${question?.question} - ${option?.text}`;
  }).join('\n');

  return `Based on the following personality quiz answers, analyze the user's musical preferences and recommend 4-5 songs with actual YouTube links that perfectly match their mood and personality:

${personalityProfile}

Please provide:
1. A brief personality description (2-3 sentences) explaining their musical taste
2. 4-5 specific song recommendations with:
   - Song title and artist
   - Actual working YouTube URL (format: https://www.youtube.com/watch?v=VIDEO_ID)
   - Genre
   - Duration (estimate)
   - Brief description of why this song matches their personality (1-2 sentences)
   - Rating out of 5 stars (as a decimal, e.g., 4.8)

Format your response as JSON with this structure:
{
  "personalityDescription": "string",
  "recommendations": [
    {
      "title": "string",
      "artist": "string", 
      "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID",
      "genre": "string",
      "duration": "string",
      "description": "string",
      "rating": number
    }
  ]
}

Make sure all YouTube URLs are real and working. Choose popular, well-known songs that actually exist on YouTube.`;
}
