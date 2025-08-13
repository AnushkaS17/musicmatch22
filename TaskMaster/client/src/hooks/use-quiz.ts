import { useState, useCallback } from 'react';
import { QuizAnswer, QuizQuestion } from '@shared/types/quiz';
import { QUIZ_QUESTIONS } from '@shared/constants/questions';

export function useQuiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === QUIZ_QUESTIONS.length - 1;
  const progress = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;

  const saveAnswer = useCallback((questionId: string, value: string) => {
    setAnswers(prev => {
      const existingIndex = prev.findIndex(a => a.questionId === questionId);
      const newAnswer = { questionId, selectedValue: value };
      
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = newAnswer;
        return updated;
      }
      
      return [...prev, newAnswer];
    });
  }, []);

  const nextQuestion = useCallback(() => {
    if (selectedAnswer && currentQuestion) {
      saveAnswer(currentQuestion.id, selectedAnswer);
    }
    
    if (!isLastQuestion) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer('');
    }
  }, [selectedAnswer, currentQuestion, isLastQuestion, saveAnswer]);

  const previousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      // Load previous answer if exists
      const previousAnswer = answers.find(a => a.questionId === QUIZ_QUESTIONS[currentQuestionIndex - 1].id);
      setSelectedAnswer(previousAnswer?.selectedValue || '');
    }
  }, [currentQuestionIndex, answers]);

  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer('');
  }, []);

  const canProceed = selectedAnswer !== '';
  const canGoBack = currentQuestionIndex > 0;

  return {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions: QUIZ_QUESTIONS.length,
    progress,
    selectedAnswer,
    setSelectedAnswer,
    answers,
    nextQuestion,
    previousQuestion,
    resetQuiz,
    isLastQuestion,
    canProceed,
    canGoBack
  };
}
