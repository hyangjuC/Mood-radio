export interface Track {
  title: string;
  artist: string;
}

export interface Recommendation {
  title: string;
  djMessage: string;
  tracks: Track[];
  keywords: string[];
  gradientColors: string[];
}

export interface DiaryEntry extends Recommendation {
  id: string;
  date: string;
  sayeon: string;
}

export enum View {
  Input = 'INPUT',
  DjMessage = 'DJ_MESSAGE',
  Card = 'CARD',
  Diary = 'DIARY',
}