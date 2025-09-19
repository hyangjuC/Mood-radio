import React from 'react';

export const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-white w-full h-full bg-black">
      <div className="flex flex-col items-center justify-center space-y-8 text-center">
        <div className="flex items-end justify-center space-x-2 h-16">
          <div className="w-2 bg-cyan-400 animate-wave-sm"></div>
          <div className="w-2 bg-pink-500 animate-wave-md"></div>
          <div className="w-2 bg-purple-500 animate-wave-lg"></div>
          <div className="w-2 bg-cyan-400 animate-wave-md"></div>
          <div className="w-2 bg-pink-500 animate-wave-sm"></div>
        </div>
        <p className="text-lg font-semibold text-gray-300">
          Selecting tracks...
        </p>
      </div>
    </div>
  );
};