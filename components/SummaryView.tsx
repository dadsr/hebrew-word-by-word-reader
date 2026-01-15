import React from 'react';
import { ReadingStats } from '../types';

interface SummaryViewProps {
  stats: ReadingStats;
  onRestart: () => void;
  onNewText: () => void;
}

const SummaryView: React.FC<SummaryViewProps> = ({ stats, onRestart, onNewText }) => {
  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${Math.round(seconds)} שניות`;
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins} דקות ו-${secs} שניות`;
  };

  return (
    <div className="summary-view">
      <div className="finish-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
        </svg>
      </div>
      
      <h1 className="summary-title">סיכום תרגול</h1>
      <p className="summary-text">איזה יופי! קראת הכל!</p>
      
      <div className="stats-grid">
        <div className="stat-card stat-orange">
          <p className="stat-label">סך מילים</p>
          <p className="stat-value">{stats.totalWords}</p>
        </div>
        
        <div className="stat-card stat-blue">
          <p className="stat-label">זמן כולל</p>
          <p className="stat-value">{formatTime(stats.totalTimeSeconds)}</p>
        </div>
        
        <div className="stat-card stat-green">
          <p className="stat-label">מהירות ממוצעת</p>
          <p className="stat-value">{stats.averageSecondsPerWord.toFixed(1)} שניות</p>
        </div>
      </div>

      <div className="breakdown-container">
        <h3>פירוט לפי פיסקאות:</h3>
        <div className="breakdown-list">
          <div className="breakdown-item header-item">
            <span>פיסקה</span>
            <span>מילים</span>
            <span>זמן</span>
            <span>מהירות (ש'/מילה)</span>
          </div>
          {stats.paragraphBreakdown.map((p, i) => (
            <div key={i} className="breakdown-item">
              <span>{p.paragraphIndex + 1}</span>
              <span>{p.wordCount}</span>
              <span>{Math.round(p.timeSeconds)} ש'</span>
              <span>{p.avgSecondsPerWord.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="summary-actions">
        <button onClick={onRestart} className="btn-primary-summary">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          לקרוא שוב
        </button>
        
        <button onClick={onNewText} className="btn-secondary-summary">
          טקסט חדש
        </button>
      </div>
    </div>
  );
};

export default SummaryView;