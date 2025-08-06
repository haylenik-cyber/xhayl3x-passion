
import React, { useState, useCallback, useEffect } from 'react';
import { IcebreakerCategory, IcebreakerQuestion } from '../types.ts';
import { ICEBREAKER_CATEGORIES } from '../constants.ts';
import IcebreakerCard from './IcebreakerCard.tsx';

const IcebreakersUI: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>(ICEBREAKER_CATEGORIES[0].id);
  const [currentQuestion, setCurrentQuestion] = useState<IcebreakerQuestion | null>(null);

  const handleGenerate = useCallback(() => {
    const category = ICEBREAKER_CATEGORIES.find(c => c.id === selectedCategory);
    if (category && category.questions.length > 0) {
      const randomIndex = Math.floor(Math.random() * category.questions.length);
      setCurrentQuestion(category.questions[randomIndex]);
    } else {
        setCurrentQuestion(null);
    }
  }, [selectedCategory]);

  useEffect(() => {
    handleGenerate();
  }, [handleGenerate]);

  return (
    <div className="bg-brand-surface/70 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl shadow-black/50 border border-brand-border transition-all duration-500 hover:shadow-brand-primary/20 hover:border-brand-primary/50 transform hover:-translate-y-1">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-brand-primary">Flirty Icebreakers</h2>
        <p className="text-brand-text-secondary mt-2 text-sm max-w-2xl mx-auto">
          Generate fun, flirty questions to spark chemistry and deepen desire. Select a category and generate a new question.
        </p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="categorySelect" className="block text-sm font-medium text-brand-text-secondary mb-2">Select a Category</label>
          <select
            id="categorySelect"
            className="w-full p-3 bg-brand-background/50 border border-brand-border rounded-lg focus:ring-2 focus:ring-brand-accent focus:border-transparent transition"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {ICEBREAKER_CATEGORIES.map(category => (
              <option key={category.id} value={category.id} className="bg-brand-background text-brand-text-primary">{category.name}</option>
            ))}
          </select>
        </div>
        
        <div className="text-center pt-4">
          <button
            onClick={handleGenerate}
            className="w-full sm:w-auto bg-gradient-to-r from-brand-primary to-red-600 text-white font-bold py-3 px-12 rounded-full transition-all duration-300 flex items-center justify-center mx-auto hover:scale-105 hover:shadow-xl hover:shadow-brand-primary/40 animate-pulse"
            style={{animationDuration: '3s'}}
          >
            Generate New Question
          </button>
        </div>
      </div>
      
      <div className="mt-8 border-t border-brand-border pt-6 min-h-[150px]">
        {currentQuestion && (
          <IcebreakerCard 
            key={currentQuestion.question} 
            question={currentQuestion.question}
            followUp={currentQuestion.followUp}
          />
        )}
      </div>
    </div>
  );
};

export default IcebreakersUI;