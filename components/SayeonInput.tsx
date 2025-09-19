
import React from 'react';

interface SayeonInputProps {
  sayeon: string;
  setSayeon: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const SayeonInput: React.FC<SayeonInputProps> = ({ sayeon, setSayeon, onSubmit, isLoading }) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full bg-[#FDFBF7] border border-[#EAE3D9] rounded-lg shadow-lg p-6 md:p-10 relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
        <div className="absolute top-4 left-4">
          <div className="w-8 h-1 bg-[#EAE3D9] mb-1.5"></div>
          <div className="w-6 h-1 bg-[#EAE3D9]"></div>
        </div>
        <div className="absolute top-4 right-4 flex items-center space-x-2">
            <span className="text-sm text-gray-400 font-nanum">Notes</span>
            <div className="w-3 h-3 rounded-full border border-red-300"></div>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 text-[#4A4A4A] font-nanum">MoodRadio</h1>
        <p className="text-center text-gray-500 mb-8 font-nanum">당신의 이야기를 음악으로 들려주세요</p>

        <textarea
          value={sayeon}
          onChange={(e) => setSayeon(e.target.value)}
          placeholder="오늘 어떤 하루를 보내셨나요? 당신의 이야기가 곧 플레이리스트가 됩니다."
          className="w-full h-48 md:h-64 p-4 bg-transparent border-t border-dashed border-[#D1C7B8] focus:outline-none focus:ring-0 resize-none font-nanum text-lg leading-relaxed text-gray-700 placeholder-gray-400"
          disabled={isLoading}
        />
        
        <div className="w-full border-b border-dashed border-[#D1C7B8] my-4"></div>

        <button
          onClick={onSubmit}
          disabled={isLoading || sayeon.trim().length === 0}
          className="w-full py-3 px-6 bg-[#3D3D3D] text-white font-bold rounded-md hover:bg-[#2A2A2A] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3D3D3D] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? '음악을 찾는 중...' : '사연 보내기'}
        </button>
      </div>
    </div>
  );
};
