
export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface CourseData {
  title: string;
  summary: string;
  quiz: QuizQuestion[];
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
  imageUrl?: string;
}

export interface Azkar {
  id: string;
  text: string;
  arabic: string;
  transcription?: string;
  target: number;
  desc?: string;
}

export type AppTab = 'home' | 'read' | 'quiz' | 'stats' | 'azkars' | 'transcribe' | 'analyze';
