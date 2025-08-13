import React from 'react';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  onGoHome: () => void;
}

export default function ErrorState({ message, onRetry, onGoHome }: ErrorStateProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md mx-4 text-center space-y-6">
        <div className="w-16 h-16 mx-auto bg-red-500/20 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z"></path>
          </svg>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-white">Oops! Something went wrong</h3>
          <p className="text-gray-400">{message}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={onRetry}
            className="flex-1 bg-purple-600 hover:bg-purple-700"
            data-testid="button-retry"
          >
            Try Again
          </Button>
          <Button 
            onClick={onGoHome}
            variant="secondary"
            className="flex-1 bg-gray-700 hover:bg-gray-600"
            data-testid="button-go-home"
          >
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
