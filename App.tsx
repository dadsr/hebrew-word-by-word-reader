import React, { useState, useCallback } from 'react';
import { AppStatus, ReadingStats, ParagraphStats } from './types';
import InputView from './components/InputView';
import ReadingView from './components/ReadingView';
import SummaryView from './components/SummaryView';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.INPUT);
  const [inputText, setInputText] = useState<string>('');
  const [paragraphs, setParagraphs] = useState<string[][]>([]);
  const [stats, setStats] = useState<ReadingStats | null>(null);

  const handleStartReading = (text: string) => {
    // Split into paragraphs by newline, then into words
    const rawParagraphs = text.split(/\r?\n/).filter(p => p.trim().length > 0);
    const processedParagraphs = rawParagraphs.map(p => 
      p.trim().split(/\s+/).filter(w => w.length > 0)
    ).filter(p => p.length > 0);

    if (processedParagraphs.length === 0) return;

    setInputText(text);
    setParagraphs(processedParagraphs);
    setStatus(AppStatus.READING);
  };

  const handleFinishReading = (finalStats: ReadingStats) => {
    setStats(finalStats);
    setStatus(AppStatus.FINISHED);
  };

  const handleRestart = () => {
    setStats(null);
    setStatus(AppStatus.READING);
  };

  const handleBackToInput = () => {
    setStatus(AppStatus.INPUT);
    setStats(null);
  };

  return (
    <div className="app-container" dir="rtl">
      <div className="content-card">
        {status === AppStatus.INPUT && (
          <InputView onStart={handleStartReading} initialText={inputText} />
        )}
        
        {status === AppStatus.READING && (
          <ReadingView 
            paragraphs={paragraphs} 
            onFinish={handleFinishReading} 
            onCancel={handleBackToInput}
          />
        )}

        {status === AppStatus.FINISHED && stats && (
          <SummaryView 
            stats={stats} 
            onRestart={handleRestart} 
            onNewText={handleBackToInput} 
          />
        )}
      </div>
    </div>
  );
};

export default App;