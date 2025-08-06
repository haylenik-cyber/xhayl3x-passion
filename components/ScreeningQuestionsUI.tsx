

import React, { useState, useCallback } from 'react';
import { QuestionCategory } from '../types.ts';
import { SCREENING_QUESTIONS, QUESTION_CATEGORIES } from '../constants.ts';
import QuestionCard from './QuestionCard.tsx';
import SkeletonLoader from './SkeletonLoader.tsx';

const ScreeningQuestionsUI: React.FC = () => {
  const [selectedCategories, setSelectedCategories] = useState<Set<QuestionCategory>>(new Set());
  const [generatedQuestions, setGeneratedQuestions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const toggleCategory = (category: QuestionCategory) => {
    setSelectedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const handleGenerate = useCallback(() => {
    if (selectedCategories.size === 0) {
      setError('Please select at least one category to generate questions.');
      setGeneratedQuestions([]);
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedQuestions([]);
    
    setTimeout(() => {
      const allQuestions: string[] = [];
      selectedCategories.forEach(category => {
        allQuestions.push(...SCREENING_QUESTIONS[category]);
      });

      const shuffled = allQuestions.sort(() => 0.5 - Math.random());
      setGeneratedQuestions(shuffled.slice(0, 5));
      setIsLoading(false);
    }, 500);

  }, [selectedCategories]);


  return (
    <div className="bg-brand-surface/70 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl shadow-black/50 border border-brand-border transition-all duration-500 hover:shadow-brand-primary/20 hover:border-brand-primary/50 transform hover:-translate-y-1">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-brand-primary">Advanced Screening Questions</h2>
        <p className="text-brand-text-secondary mt-2 text-sm max-w-2xl mx-auto">
          Vet potential connections and ensure alignment. Select categories and generate thoughtful questions to ask.
        </p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-brand-text-secondary mb-3">1. Select Categories</label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(QUESTION_CATEGORIES) as QuestionCategory[]).map(key => (
              <button
                key={key}
                onClick={() => toggleCategory(key)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 border-2 
                  ${selectedCategories.has(key) ? 'bg-brand-primary border-transparent text-white scale-105 shadow-lg shadow-brand-primary/20' : 'bg-transparent border-brand-border hover:border-brand-accent hover:text-black text-brand-text-secondary'}`}
              >
                {QUESTION_CATEGORIES[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={handleGenerate}
            disabled={selectedCategories.size === 0 || isLoading}
            className="w-full sm:w-auto bg-gradient-to-r from-brand-primary to-red-600 text-white font-bold py-3 px-12 rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto hover:scale-105 hover:shadow-xl hover:shadow-brand-primary/40 animate-pulse"
            style={{animationDuration: '3s'}}
          >
            {isLoading ? 'Generating...' : 'Generate Questions'}
          </button>
        </div>
      </div>
      
      <div className="mt-8 border-t border-brand-border pt-6">
        {isLoading && <SkeletonLoader />}
        {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</div>}
        {generatedQuestions.length > 0 && !isLoading &&(
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-center mb-4">Your Generated Questions</h3>
            {generatedQuestions.map((q, index) => (
              <QuestionCard key={index} question={q} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScreeningQuestionsUI;