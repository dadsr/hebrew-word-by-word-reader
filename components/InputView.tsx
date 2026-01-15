import React, { useState, useEffect } from 'react';

interface InputViewProps {
  onStart: (text: string) => void;
  initialText: string;
}

const STORAGE_KEY = 'hebrew_reader_recent_texts';

const InputView: React.FC<InputViewProps> = ({ onStart, initialText }) => {
  const [text, setText] = useState(initialText);
  const [recentTexts, setRecentTexts] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setRecentTexts(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse recent texts", e);
      }
    }
  }, []);

  const saveText = (newText: string) => {
    const updated = [newText, ...recentTexts.filter(t => t !== newText)].slice(0, 3);
    setRecentTexts(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      saveText(text.trim());
      onStart(text);
    }
  };

  const handleSelectRecent = (recent: string) => {
    setText(recent);
  };

  return (
    <div className="input-view">
      <h1>תרגול קריאה בעברית</h1>
      <p>הדביקו או הקלידו כאן טקסט בעברית כדי להתחיל להתאמן.</p>
      
      <form onSubmit={handleSubmit} className="input-form">
        <textarea
          dir="rtl"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="לדוגמה: שלום, אני לומד לקרוא מילה אחר מילה..."
          className="text-input"
        />
        
        {recentTexts.length > 0 && (
          <div className="recent-texts-section">
            <span className="recent-label">טקסטים קודמים:</span>
            <div className="recent-chips">
              {recentTexts.map((rt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="recent-chip"
                  onClick={() => handleSelectRecent(rt)}
                  title={rt}
                >
                  {rt.slice(0, 20)}{rt.length > 20 ? '...' : ''}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!text.trim()}
          className="btn-primary"
        >
          <span>בואו נתחיל לקרוא!</span>
        </button>
      </form>
    </div>
  );
};

export default InputView;