
import React from 'react';
import Icon from './Icon';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const progressPercentage = (current / total) * 100;

  return (
    <div className="w-full">
        <div className="flex justify-between items-center mb-1 text-sm text-gray-600 font-medium">
            <span>Progress</span>
            <span>{current} / {total}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
            className="bg-green-500 h-4 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
            ></div>
        </div>
    </div>
  );
};

export default ProgressBar;
