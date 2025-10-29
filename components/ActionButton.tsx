import React from 'react';
import { MicrophoneIcon } from './icons/MicrophoneIcon';
import { StopIcon } from './icons/StopIcon';
import { Loader } from './Loader';

interface ActionButtonProps {
  isListening: boolean;
  isLoading: boolean;
  isSupported: boolean;
  onClick: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({ isListening, isLoading, isSupported, onClick }) => {
  const isDisabled = isLoading || !isSupported;
  
  const buttonText = isLoading ? 'Processing...' : isListening ? 'Stop Listening' : 'Start Listening';
  const Icon = isListening ? StopIcon : MicrophoneIcon;

  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`relative flex items-center justify-center w-64 h-16 px-8 py-4 text-xl font-semibold text-white rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-offset-2 dark:focus:ring-offset-slate-900
        ${isListening ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' : 'bg-sky-600 hover:bg-sky-700 focus:ring-sky-500'}
        ${isDisabled ? 'opacity-60 cursor-not-allowed hover:scale-100' : ''}
      `}
    >
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Icon className="w-7 h-7 mr-3" />
          <span>{buttonText}</span>
        </>
      )}
    </button>
  );
};

export default ActionButton;
