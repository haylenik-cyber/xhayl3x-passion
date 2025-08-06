

import React from 'react';
import { CardContent } from '../types.ts';

const GameCard: React.FC<{ card: CardContent }> = ({ card }) => {
  const isTruth = card.type === 'Truth';
  const borderColor = isTruth ? 'border-brand-accent' : 'border-brand-primary';
  const textColor = isTruth ? 'text-brand-accent' : 'text-brand-primary';
  const shadowFilter = isTruth ? 'drop-shadow-[0_0_15px_rgba(230,169,25,0.6)]' : 'drop-shadow-[0_0_15px_rgba(199,0,57,0.6)]';

  return (
    <div className={`w-full max-w-lg h-80 p-6 sm:p-8 flex flex-col justify-center items-center text-center bg-brand-surface/80 backdrop-blur-xl border-4 ${borderColor} rounded-2xl shadow-2xl transform transition-all duration-500 animate-fadeInUp ${shadowFilter}`}>
      <h3 className={`text-3xl font-bold ${textColor} mb-4`}>{card.type}</h3>
      <p className="text-brand-text-primary text-lg sm:text-xl font-medium flex-grow flex items-center">{card.text}</p>
    </div>
  );
};

export default GameCard;