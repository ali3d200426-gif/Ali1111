
import React, { useState } from 'react';
import useVoiceRecorder from '../hooks/useVoiceRecorder';
import Icon from './Icon';

interface RecorderControlProps {
  onSubmission: () => void;
}

const RecorderControl: React.FC<RecorderControlProps> = ({ onSubmission }) => {
  const { isRecording, startRecording, stopRecording, audioBlob, recordingTime } = useVoiceRecorder();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!audioBlob) return;
    setIsSubmitting(true);
    // Simulate sending the audio to an email
    console.log("Simulating sending audio to aaui@novonordisk.com");
    console.log("Audio Blob:", audioBlob);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        onSubmission();
        setIsSubmitted(false);
      }, 1500); // Wait for checkmark animation before moving on
    }, 2000);
  };
  
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isSubmitting) {
    return (
        <div className="flex items-center justify-center h-[56px]">
            <svg className="animate-spin h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="ml-3 text-lg font-semibold text-gray-700">Submitting...</span>
        </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center h-[56px] bg-green-500 rounded-lg">
          <Icon name="check" className="w-8 h-8 text-white"/>
          <span className="ml-3 text-lg font-semibold text-white">Answer Submitted!</span>
      </div>
    );
  }
  
  if (audioBlob) {
    return (
        <div className="flex items-center justify-between">
            <span className="font-mono text-gray-700">{formatTime(recordingTime)}</span>
            <button
                onClick={handleSubmit}
                className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75"
            >
                SUBMIT
            </button>
        </div>
    );
  }

  if (isRecording) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="ml-3 font-mono text-red-600">{formatTime(recordingTime)}</span>
            </div>
            <button onClick={stopRecording} className="bg-red-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75">
                STOP
            </button>
      </div>
    );
  }

  return (
    <button
      onClick={startRecording}
      className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 flex items-center justify-center text-lg"
    >
        <Icon name="microphone" className="w-6 h-6 mr-2"/>
      RECORD ANSWER
    </button>
  );
};

export default RecorderControl;
