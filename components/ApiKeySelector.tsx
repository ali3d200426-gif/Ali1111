
import React, { useState } from 'react';
import Icon from './Icon';

interface ApiKeySelectorProps {
  onKeySelected: () => void;
}

const ApiKeySelector: React.FC<ApiKeySelectorProps> = ({ onKeySelected }) => {
  const [isSelecting, setIsSelecting] = useState(false);

  const handleSelectKey = async () => {
    setIsSelecting(true);
    try {
      await window.aistudio.openSelectKey();
      // Assume success and let the parent component handle verification
      onKeySelected();
    } catch (error) {
      console.error("Error opening API key selection:", error);
      // Handle error state if needed
    } finally {
      setIsSelecting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-sm w-full">
        <Icon name="spark" className="w-16 h-16 mx-auto text-blue-500" />
        <h1 className="text-2xl font-bold text-gray-800 mt-4">Welcome to the Training Module</h1>
        <p className="text-gray-600 mt-2">
          This application uses Google's Veo model for video generation. Please select an API key to continue.
        </p>
        <p className="text-xs text-gray-500 mt-4">
          For information about billing, please visit{' '}
          <a
            href="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            ai.google.dev/gemini-api/docs/billing
          </a>.
        </p>
        <button
          onClick={handleSelectKey}
          disabled={isSelecting}
          className="w-full mt-6 bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
        >
          {isSelecting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Opening...
            </>
          ) : (
             'Select API Key'
          )}
        </button>
      </div>
    </div>
  );
};

export default ApiKeySelector;
