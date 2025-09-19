
import React from 'react';
import type { Recommendation } from '../types';
import { MusicNoteIcon, ChevronLeftIcon } from './icons';

interface RecommendationCardProps {
  recommendation: Recommendation;
  onSave: () => void;
  onBack: () => void;
  isSaved: boolean;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation, onSave, onBack, isSaved }) => {
  const { title, tracks, gradientColors } = recommendation;
  
  if (!tracks || tracks.length === 0) {
    return <div>No tracks found.</div>;
  }

  const [mainTrack, ...otherTracks] = tracks;

  const gradientStyle = {
    background: `linear-gradient(135deg, ${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`
  };

  const handleShare = () => {
    alert("Sharing functionality is for demonstration purposes!");
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center p-4 h-full">
      <div className="w-full h-full max-h-[85vh] md:max-h-[80vh] bg-neutral-800/50 backdrop-blur-lg rounded-3xl p-4 md:p-6 text-white shadow-2xl flex flex-col relative overflow-hidden">
        
        <header className="flex items-center justify-between mb-4 md:mb-6 z-10">
            <button onClick={onBack} className="w-10 h-10 flex items-center justify-center bg-black/20 rounded-full hover:bg-black/40 transition-colors">
                <ChevronLeftIcon className="w-6 h-6"/>
            </button>
            <p className="font-semibold text-base md:text-lg truncate px-2">{title}</p>
            <div className="w-10 h-10"></div>
        </header>

        <div className="aspect-square w-full rounded-xl shadow-lg mb-4 md:mb-6 flex items-center justify-center" style={gradientStyle}>
            <MusicNoteIcon className="w-24 h-24 text-white/50" />
        </div>

        <div className="text-center mb-4 md:mb-6">
            <h2 className="text-2xl md:text-3xl font-bold truncate">{mainTrack.title}</h2>
            <p className="text-base md:text-lg opacity-80">{mainTrack.artist}</p>
        </div>

        <div className="flex-grow overflow-y-auto mb-4 border-t border-white/10 pt-4">
            <h3 className="text-sm font-semibold uppercase text-white/60 mb-2 px-2">Up Next</h3>
            <ul className="space-y-2">
            {otherTracks.map((track, index) => (
              <li key={index} className="flex items-center bg-white/5 p-2 rounded-lg">
                <MusicNoteIcon className="w-5 h-5 mr-3 text-white/50" />
                <div>
                  <p className="font-semibold text-sm">{track.title}</p>
                  <p className="text-xs opacity-70">{track.artist}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        
        <footer className="z-10 flex flex-col space-y-3 mt-auto pt-4 border-t border-white/10">
            <button 
              onClick={onSave} 
              disabled={isSaved}
              className="w-full py-3 text-base font-semibold rounded-full transition-colors bg-pink-500 hover:bg-pink-600 disabled:bg-gray-500 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSaved ? '저장 완료!' : '내 플레이리스트에 저장'}
            </button>
            <button 
              onClick={handleShare}
              className="w-full py-3 text-base font-semibold rounded-full transition-colors bg-white/10 hover:bg-white/20"
            >
              공유하기
            </button>
        </footer>
      </div>
    </div>
  );
};
