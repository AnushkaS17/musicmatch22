import React from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useQuiz } from '@/hooks/use-quiz';
import { useRecommendations } from '@/hooks/use-recommendations';
import LoadingState from '@/components/loading-state';
import ErrorState from '@/components/error-state';

export default function QuizPage() {
  const [, setLocation] = useLocation();
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    progress,
    selectedAnswer,
    setSelectedAnswer,
    answers,
    nextQuestion,
    previousQuestion,
    isLastQuestion,
    canProceed,
    canGoBack
  } = useQuiz();

  const recommendationsMutation = useRecommendations();

  const handleNext = async () => {
    if (isLastQuestion && selectedAnswer) {
      // Save final answer and get recommendations
      const finalAnswers = [...answers, { questionId: currentQuestion.id, selectedValue: selectedAnswer }];
      
      try {
        const result = await recommendationsMutation.mutateAsync(finalAnswers);
        // Store recommendations in sessionStorage for reliable transfer
        sessionStorage.setItem('tuneMatchRecommendations', JSON.stringify(result));
        setLocation('/results');
      } catch (error) {
        // Error is handled by the mutation, will show error state
      }
    } else {
      nextQuestion();
    }
  };

  const handleSkip = () => {
    // Use current answers for recommendations, even if incomplete
    if (answers.length > 0) {
      recommendationsMutation.mutate(answers, {
        onSuccess: (result) => {
          // Store recommendations in sessionStorage for reliable transfer
          sessionStorage.setItem('tuneMatchRecommendations', JSON.stringify(result));
          setLocation('/results');
        }
      });
    } else {
      // Navigate to results with empty state
      setLocation('/results');
    }
  };

  if (recommendationsMutation.isPending) {
    return <LoadingState />;
  }

  if (recommendationsMutation.isError) {
    return (
      <ErrorState
        message={recommendationsMutation.error?.message || 'Failed to generate recommendations.'}
        onRetry={() => recommendationsMutation.reset()}
        onGoHome={() => setLocation('/')}
      />
    );
  }

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header with progress */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Personality Quiz</h1>
          <p className="text-gray-400">Let's discover your musical personality!</p>
          
          {/* Progress bar */}
          <div className="mt-6 bg-gray-700 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-full rounded-full transition-all duration-500 ease-out"
              style={{width: `${progress}%`}}
            />
          </div>
          <div className="mt-2 text-sm text-gray-400">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </div>
        </div>

        {/* Quiz Question Card */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700">
          <h2 className="text-2xl font-semibold text-white mb-6 leading-relaxed">
            {currentQuestion.question}
          </h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option) => (
              <label key={option.value} className="block cursor-pointer group">
                <input 
                  type="radio" 
                  name="quiz-answer" 
                  value={option.value} 
                  checked={selectedAnswer === option.value}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  className="sr-only"
                  data-testid={`radio-${option.value}`}
                />
                <div className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedAnswer === option.value 
                    ? 'border-purple-500 bg-gray-700/50' 
                    : 'border-gray-600 bg-gray-700/30 group-hover:border-purple-500 group-hover:bg-gray-700/50'
                }`}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === option.value 
                        ? 'border-purple-500' 
                        : 'border-gray-500 group-hover:border-purple-500'
                    }`}>
                      {selectedAnswer === option.value && (
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      )}
                    </div>
                    <span className="text-white font-medium">
                      {option.emoji} {option.text}
                    </span>
                  </div>
                </div>
              </label>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8">
            <Button 
              onClick={previousQuestion}
              disabled={!canGoBack}
              variant="ghost"
              className={`px-6 py-3 flex items-center space-x-2 ${
                canGoBack ? 'text-gray-400 hover:text-white' : 'text-gray-600 cursor-not-allowed'
              }`}
              data-testid="button-previous"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              <span>Previous</span>
            </Button>

            <Button 
              onClick={handleNext}
              disabled={!canProceed}
              className={`px-8 py-3 font-semibold rounded-xl transition-all duration-200 flex items-center space-x-2 ${
                canProceed 
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white transform hover:scale-105' 
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
              data-testid="button-next"
            >
              <span>{isLastQuestion ? 'Get My Recommendations' : 'Next Question'}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </Button>
          </div>
        </div>

        {/* Skip button */}
        <div className="text-center mt-6">
          <Button 
            onClick={handleSkip}
            variant="link"
            className="text-gray-400 hover:text-white transition-colors duration-200 text-sm underline"
            data-testid="button-skip"
          >
            Skip remaining questions
          </Button>
        </div>
      </div>
    </div>
  );
}
