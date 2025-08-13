import { z } from "zod";

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export interface QuizOption {
  value: string;
  text: string;
  emoji: string;
}

export interface QuizAnswer {
  questionId: string;
  selectedValue: string;
}

export const quizAnswersSchema = z.object({
  answers: z.array(z.object({
    questionId: z.string(),
    selectedValue: z.string()
  }))
});

export type QuizAnswersRequest = z.infer<typeof quizAnswersSchema>;
