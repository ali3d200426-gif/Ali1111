
import React, { useState } from 'react';
import type { TrainingQuestion } from '../types';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';
import RecorderControl from './RecorderControl';
import Icon from './Icon';

interface TrainingModuleProps {
  questions: TrainingQuestion[];
  videoUrl: string;
}

const TrainingModule: React.FC<TrainingModuleProps> = ({ questions, videoUrl }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);

  const handleAnswerSubmitted = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowCompletion(true);
    }
  };

  if (showCompletion) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-green-50">
        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6">
           <Icon name="check" className="w-16 h-16 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-green-800">Training Complete!</h1>
        <p className="text-gray-600 mt-2 text-lg">
          Excellent work! Your responses have been recorded.
        </p>
        <button onClick={() => {
            setCurrentQuestionIndex(0);
            setShowCompletion(false);
        }}
        className="mt-8 bg-green-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75"
        >
            Start Over
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="flex flex-col h-full bg-slate-100">
      <header className="p-4">
        <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
      </header>
      <div className="flex-grow flex flex-col p-4">
        <QuestionCard question={currentQuestion} videoUrl={videoUrl} />
      </div>
      <footer className="p-4 border-t-2 border-slate-200 bg-white">
        <RecorderControl onSubmission={handleAnswerSubmitted} />
      </footer>
    </div>
  );
};

export default TrainingModule;
