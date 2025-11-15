
import React from 'react';
import type { TrainingQuestion } from '../types';
import Icon from './Icon';

interface QuestionCardProps {
  question: TrainingQuestion;
  videoUrl: string;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, videoUrl }) => {
  return (
    <div className="relative flex-grow rounded-2xl overflow-hidden shadow-lg flex items-center justify-center text-center p-6 bg-black">
      <video
        src={videoUrl}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-40 z-0"
      />
      <div className="relative z-10 text-white">
        {question.type === 'objection' && (
          <div className="flex items-center justify-center mb-4 text-yellow-300">
            <Icon name="video_spark" className="w-8 h-8 mr-2" />
            <span className="text-lg font-bold">HCP OBJECTION</span>
          </div>
        )}
        <h2 className="text-3xl font-bold leading-tight drop-shadow-md">
          {question.question}
        </h2>
      </div>
    </div>
  );
};

export default QuestionCard;
