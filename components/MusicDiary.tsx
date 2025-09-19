import React from 'react';
import type { DiaryEntry } from '../types';

interface MusicDiaryProps {
  entries: DiaryEntry[];
}

const DiaryCard: React.FC<{ entry: DiaryEntry }> = ({ entry }) => {
  const gradientStyle = {
    background: `linear-gradient(135deg, ${entry.gradientColors[0]}, ${entry.gradientColors[1]}, ${entry.gradientColors[2]})`
  };
  
  return (
    <div 
      style={gradientStyle}
      className="rounded-xl p-4 text-white shadow-lg flex flex-col justify-between h-48 relative overflow-hidden transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative z-10 drop-shadow-sm">
        <p className="text-xs opacity-80">{new Date(entry.date).toLocaleDateString()}</p>
        <h3 className="font-bold text-lg truncate">{entry.title}</h3>
        <p className="text-xs opacity-90 italic mt-1 line-clamp-2">"{entry.djMessage}"</p>
      </div>
      <div className="relative z-10 mt-2 drop-shadow-sm">
        <p className="text-xs font-semibold line-clamp-1">{entry.tracks[0].title} - {entry.tracks[0].artist}</p>
        <p className="text-xs opacity-70 line-clamp-1">and {entry.tracks.length - 1} more...</p>
      </div>
    </div>
  );
};


export const MusicDiary: React.FC<MusicDiaryProps> = ({ entries }) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8">
      <h2 className="text-3xl font-bold text-white text-center mb-8 font-nanum">나의 음악 다이어리</h2>
      {entries.length === 0 ? (
        <div className="text-center text-gray-400 bg-white/5 p-8 rounded-lg">
          <p className="font-nanum text-lg">아직 기록된 이야기가 없어요.</p>
          <p className="mt-2 text-sm">당신의 첫번째 음악 이야기를 만들어보세요!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {entries.map(entry => (
            <DiaryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
};