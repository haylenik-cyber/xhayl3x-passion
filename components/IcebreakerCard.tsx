
import React, { useState, useCallback } from 'react';

const CopyButton: React.FC<{ textToCopy: string }> = ({ textToCopy }) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [textToCopy]);

  return (
    <div className="relative group flex-shrink-0">
      <button
        onClick={handleCopy}
        className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 bg-white/5 text-brand-text-secondary hover:bg-brand-accent hover:text-black"
        aria-label="Copy"
      >
        {copied ? (
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        ) : (
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
        )}
      </button>
      <div className="absolute -top-8 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded-md">
          {copied ? 'Copied!' : 'Copy'}
        </span>
      </div>
    </div>
  );
};

const IcebreakerCard: React.FC<{ question: string; followUp: string; }> = ({ question, followUp }) => {
  return (
    <div 
        className="bg-brand-background/60 backdrop-blur-md p-4 sm:p-6 rounded-lg border border-brand-border transition-all animate-fadeInUp opacity-0 hover:border-brand-accent/70 hover:-translate-y-1"
        style={{ animationFillMode: 'forwards', transformStyle: 'preserve-3d' }}
    >
      <div className="flex justify-between items-start gap-4 pb-4 border-b border-brand-border/50">
        <p className="text-brand-text-primary flex-grow text-lg font-semibold">{question}</p>
        <CopyButton textToCopy={question} />
      </div>
      <div className="flex justify-between items-start gap-4 pt-4">
        <div className="flex-grow">
          <p className="text-sm font-medium text-brand-accent mb-1">Playful Follow-up:</p>
          <p className="text-brand-text-secondary italic">"{followUp}"</p>
        </div>
        <CopyButton textToCopy={followUp} />
      </div>
    </div>
  );
};

export default IcebreakerCard;