export enum AppStatus {
  INPUT = 'INPUT',
  READING = 'READING',
  FINISHED = 'FINISHED'
}

export interface ParagraphStats {
  paragraphIndex: number;
  wordCount: number;
  timeSeconds: number;
  avgSecondsPerWord: number;
}

export interface ReadingStats {
  totalWords: number;
  totalTimeSeconds: number;
  averageSecondsPerWord: number;
  paragraphBreakdown: ParagraphStats[];
}