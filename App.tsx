import React, { useState, useEffect, useCallback } from 'react';
import ApiKeySelector from './components/ApiKeySelector';
import TrainingModule from './components/TrainingModule';
import { generateTrainingData } from './services/geminiService';
import type { TrainingQuestion } from './types';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [hasApiKey, setHasApiKey] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadingMessage, setLoadingMessage] = useState<string>('Checking API Key status...');
  const [questions, setQuestions] = useState<TrainingQuestion[]>([]);
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const checkApiKey = useCallback(async () => {
    setIsLoading(true);
    setLoadingMessage('Verifying API Key...');
    try {
      const keyStatus = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(keyStatus);
    } catch (e) {
      console.error('Error checking API key:', e);
      setError('Could not verify API key status. Please try again.');
      setHasApiKey(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkApiKey();
  }, [checkApiKey]);

  const handleKeySelection = () => {
    setHasApiKey(true);
  };
  
  const resetAndRetry = () => {
    setHasApiKey(false);
    setError(null);
    setIsLoading(true);
    checkApiKey();
  };

  const loadTrainingData = useCallback(async () => {
    if (!hasApiKey) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const data = await generateTrainingData(setLoadingMessage);
      setQuestions(data.questions);
      setVideoUrl(data.videoUrl);
    } catch (err: any) {
      console.error('Failed to generate training data:', err);
      // The error from the API might be an object, not a standard Error instance.
      // Stringify it to reliably check for the message.
      const errorString = JSON.stringify(err);

       if (errorString.includes("Requested entity was not found.")) {
         setError("API Key is invalid or lacks permissions for the requested models (Veo, Gemini Pro). Please select a different key and try again.");
         setHasApiKey(false);
       } else {
         setError('An error occurred while generating training data. Please refresh and try again.');
       }
    } finally {
      setIsLoading(false);
    }
  }, [hasApiKey]);

  useEffect(() => {
    if (hasApiKey) {
      loadTrainingData();
    }
  }, [hasApiKey, loadTrainingData]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
          <Spinner />
          <p className="mt-4 text-lg text-gray-600 font-medium animate-pulse">{loadingMessage}</p>
        </div>
      );
    }

    if (error) {
       return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
          <p className="text-red-500 font-bold">{error}</p>
          <button
            onClick={resetAndRetry}
            className="mt-4 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
          >
            Retry
          </button>
        </div>
      );
    }

    if (!hasApiKey) {
      return <ApiKeySelector onKeySelected={handleKeySelection} />;
    }

    if (questions.length > 0 && videoUrl) {
      return <TrainingModule questions={questions} videoUrl={videoUrl} />;
    }

    return null;
  };

  return (
    <div className="h-screen w-screen bg-gray-50 flex justify-center items-center">
      <main className="w-full h-full sm:w-[400px] sm:h-[800px] sm:max-h-[90vh] bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
