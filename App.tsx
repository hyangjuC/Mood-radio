
import React, { useState, useCallback, useMemo } from 'react';
import { SayeonInput } from './components/SayeonInput';
import { LoadingIndicator } from './components/LoadingIndicator';
import { RecommendationCard } from './components/RecommendationCard';
import { MusicDiary } from './components/MusicDiary';
import { getMusicRecommendation } from './services/geminiService';
import type { Recommendation, DiaryEntry } from './types';
import { View } from './types';
import { PencilIcon, BookOpenIcon } from './components/icons';

// A new component for the DJ message view
const DjMessageView: React.FC<{ message: string; onContinue: () => void }> = ({ message, onContinue }) => {
  return (
    <div className="text-center p-8 max-w-lg mx-auto flex flex-col items-center justify-center">
        <p className="text-2xl md:text-3xl font-nanum italic leading-relaxed text-gray-200 mb-8 animate-fade-in">
            "{message}"
        </p>
        <button
            onClick={onContinue}
            className="py-3 px-8 bg-pink-500 text-white font-bold rounded-full hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 focus:ring-offset-gray-900 transition-all duration-300 transform hover:scale-105 animate-fade-in-up"
            style={{ animationDelay: '500ms' }}
        >
            내 플레이리스트 보기
        </button>
    </div>
  );
};


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Input);
  const [sayeon, setSayeon] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!sayeon.trim()) return;

    setIsLoading(true);
    setError(null);
    setRecommendation(null);

    try {
      const result = await getMusicRecommendation(sayeon);
      if (result) {
        setRecommendation(result);
        setCurrentView(View.DjMessage); // Go to DJ message first
      } else {
        setError('추천을 생성하는 데 실패했습니다. 다시 시도해주세요.');
        setCurrentView(View.Input);
      }
    } catch (err) {
      setError('오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
      setCurrentView(View.Input);
    } finally {
      setIsLoading(false);
    }
  }, [sayeon]);
  
  const handleBackToInput = useCallback(() => {
    setCurrentView(View.Input);
    setRecommendation(null);
  }, []);

  const handleSaveToDiary = useCallback(() => {
    if (!recommendation) return;
    const newEntry: DiaryEntry = {
      ...recommendation,
      id: new Date().toISOString(),
      date: new Date().toISOString(),
      sayeon: sayeon,
    };
    setDiaryEntries(prev => [newEntry, ...prev]);
  }, [recommendation, sayeon]);
  
  const isCurrentCardSaved = useMemo(() => {
    if (!recommendation) return false;
    return diaryEntries.some(entry => entry.title === recommendation.title && JSON.stringify(entry.tracks) === JSON.stringify(recommendation.tracks));
  }, [recommendation, diaryEntries]);

  const backgroundStyle = useMemo(() => {
    if ((currentView === View.Card || currentView === View.DjMessage) && recommendation?.gradientColors) {
      return {
        background: `linear-gradient(180deg, ${recommendation.gradientColors[0]}99 20%, #111827 100%)`
      };
    }
    return { background: '#111827' }; // Default bg-gray-900
  }, [currentView, recommendation]);
  
  const isModalView = [View.DjMessage, View.Card].includes(currentView);

  const renderContent = () => {
    if (isLoading) {
      return <LoadingIndicator />;
    }
    
    switch (currentView) {
      case View.Input:
        return (
          <>
            {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-md text-center mb-4">{error}</p>}
            <SayeonInput sayeon={sayeon} setSayeon={setSayeon} onSubmit={handleSubmit} isLoading={isLoading} />
          </>
        );
      case View.DjMessage:
        if (recommendation) {
            return <DjMessageView message={recommendation.djMessage} onContinue={() => setCurrentView(View.Card)} />
        }
        return null;
      case View.Card:
        if (recommendation) {
          return <RecommendationCard recommendation={recommendation} onSave={handleSaveToDiary} onBack={handleBackToInput} isSaved={isCurrentCardSaved} />;
        }
        return null;
      case View.Diary:
        return <MusicDiary entries={diaryEntries} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center p-2 md:p-4 transition-all duration-1000" style={backgroundStyle}>
      <main className="w-full flex-grow flex items-center justify-center">
        {renderContent()}
      </main>

      <nav className={`fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-800/50 backdrop-blur-sm rounded-full p-2 flex items-center space-x-2 shadow-lg z-50 transition-opacity duration-300 ${isModalView ? 'pointer-events-none opacity-50' : 'opacity-100'}`}>
        <button 
          onClick={() => {
            handleBackToInput();
            setError(null);
          }}
          className={`px-4 py-2 rounded-full flex items-center space-x-2 text-sm transition-colors ${currentView === View.Input ? 'bg-pink-500' : 'hover:bg-gray-700'}`}
        >
          <PencilIcon className="w-4 h-4" />
          <span>사연쓰기</span>
        </button>
        <button 
          onClick={() => setCurrentView(View.Diary)}
          className={`px-4 py-2 rounded-full flex items-center space-x-2 text-sm transition-colors ${currentView === View.Diary ? 'bg-pink-500' : 'hover:bg-gray-700'}`}
        >
          <BookOpenIcon className="w-4 h-4" />
          <span>다이어리</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
