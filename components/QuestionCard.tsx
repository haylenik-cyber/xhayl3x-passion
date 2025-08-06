
import React, { useState, useCallback } from 'react';

const QuestionCard: React.FC<{ question: string, index: number }> = ({ question, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(question);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [question]);

  return (
    <div 
      className="group relative bg-brand-background/60 backdrop-blur-md p-4 rounded-lg border border-brand-border transition-all duration-300 hover:border-brand-accent hover:shadow-lg hover:shadow-black/40 hover:-translate-y-1 flex justify-between items-center gap-4 animate-fadeInUp opacity-0"
      style={{ animationDelay: `${index * 100}ms`, transformStyle: 'preserve-3d' }}
    >
      <p className="text-brand-text-primary flex-grow pr-4">{question}</p>
      <div className="flex-shrink-0">
        <button
          onClick={handleCopy}
          className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 bg-white/5 text-brand-text-secondary hover:bg-brand-accent hover:text-black"
          aria-label="Copy question"
        >
          {copied ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      </div>
       <div className="absolute -top-8 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded-md">
            {copied ? 'Copied!' : 'Copy'}
          </span>
      </div>
    </div>
  );
};

export default QuestionCard;