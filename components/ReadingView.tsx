import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ReadingStats, ParagraphStats } from '../types';

interface ReadingViewProps {
  paragraphs: string[][];
  onFinish: (stats: ReadingStats) => void;
  onCancel: () => void;
}

const ReadingView: React.FC<ReadingViewProps> = ({ paragraphs, onFinish, onCancel }) => {
  const [pIndex, setPIndex] = useState(0);
  const [wIndex, setWIndex] = useState(0);
  const [isParagraphComplete, setIsParagraphComplete] = useState(false);
  const [paragraphStats, setParagraphStats] = useState<ParagraphStats[]>([]);
  
  const pStartTime = useRef<number>(Date.now());
  const sessionStartTime = useRef<number>(Date.now());

  const currentParagraph = paragraphs[pIndex];

  const finishParagraph = useCallback(() => {
    const now = Date.now();
    const duration = (now - pStartTime.current) / 1000;
    
    const newStat: ParagraphStats = {
      paragraphIndex: pIndex,
      wordCount: currentParagraph.length,
      timeSeconds: duration,
      avgSecondsPerWord: duration / currentParagraph.length
    };

    setParagraphStats(prev => [...prev, newStat]);
    setIsParagraphComplete(true);
  }, [pIndex, currentParagraph]);

  const nextWord = useCallback(() => {
    if (isParagraphComplete) return;

    if (wIndex === currentParagraph.length - 1) {
      finishParagraph();
    } else {
      setWIndex(prev => prev + 1);
    }
  }, [wIndex, currentParagraph.length, finishParagraph, isParagraphComplete]);

  const prevWord = useCallback(() => {
    if (isParagraphComplete) return;
    setWIndex(prev => Math.max(0, prev - 1));
  }, [isParagraphComplete]);

  const nextParagraph = () => {
    if (pIndex === paragraphs.length - 1) {
      const totalWords = paragraphs.reduce((acc, p) => acc + p.length, 0);
      const totalTime = (Date.now() - sessionStartTime.current) / 1000;
      
      onFinish({
        totalWords,
        totalTimeSeconds: totalTime,
        averageSecondsPerWord: totalTime / totalWords,
        paragraphBreakdown: paragraphStats
      });
    } else {
      setPIndex(prev => prev + 1);
      setWIndex(0);
      setIsParagraphComplete(false);
      pStartTime.current = Date.now();
    }
  };

  const prevParagraph = () => {
    if (pIndex > 0) {
      // Remove last stat if we go back
      setParagraphStats(prev => prev.slice(0, -1));
      setPIndex(prev => prev - 1);
      setWIndex(0);
      setIsParagraphComplete(false);
      pStartTime.current = Date.now();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Logic Swap: Left Arrow -> Next, Right Arrow -> Previous for RTL
      if (e.code === 'Space' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isParagraphComplete) {
          nextParagraph();
        } else {
          nextWord();
        }
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (!isParagraphComplete) {
          prevWord();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextWord, prevWord, isParagraphComplete, nextParagraph]);

  return (
    <div className="reading-view">
      <header className="reading-header">
        <div className="header-controls">
          <button onClick={onCancel} className="btn-back">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            חזרה
          </button>
          <div className="progress-info">
            פיסקה {pIndex + 1} מתוך {paragraphs.length}
          </div>
        </div>
        
        {!isParagraphComplete && (
          <div className="full-text-display">
            {currentParagraph.map((word, idx) => (
              <span
                key={idx}
                className={`word-span ${idx === wIndex ? 'active' : ''}`}
              >
                {word}
              </span>
            ))}
          </div>
        )}
      </header>

      <main className="focal-area">
        {isParagraphComplete ? (
          <div className="paragraph-celebration">
            <div className="celebration-icon">🎉</div>
            <h2 className="celebration-title">כל הכבוד!</h2>
            <p className="celebration-text">סיימת את הפיסקה</p>
            <div className="p-stats">
               מילים: {currentParagraph.length} | זמן: {Math.round(paragraphStats[paragraphStats.length - 1]?.timeSeconds || 0)} ש'
            </div>
          </div>
        ) : (
          <h2 className="current-word" key={`${pIndex}-${wIndex}`}>
            {currentParagraph[wIndex]}
          </h2>
        )}
      </main>

      <footer className="reading-footer">
        {isParagraphComplete ? (
          <>
            <button onClick={prevParagraph} disabled={pIndex === 0} className="nav-btn nav-btn-prev">
              פיסקה קודמת
            </button>
            <button onClick={nextParagraph} className="nav-btn nav-btn-next nav-btn-success">
              {pIndex === paragraphs.length - 1 ? 'סיום תרגול' : 'פיסקה הבאה'}
            </button>
          </>
        ) : (
          <>
            <button onClick={prevWord} disabled={wIndex === 0} className="nav-btn nav-btn-prev">
              הקודם
            </button>
            <button onClick={nextWord} className="nav-btn nav-btn-next">
              {wIndex === currentParagraph.length - 1 ? 'סיום פיסקה' : 'הבא'}
            </button>
          </>
        )}
      </footer>
      
      {!isParagraphComplete && (
        <div className="nav-hint">
          טיפ: <kbd>←</kbd> למילה הבאה, <kbd>→</kbd> למילה הקודמת
        </div>
      )}
    </div>
  );
};

export default ReadingView;