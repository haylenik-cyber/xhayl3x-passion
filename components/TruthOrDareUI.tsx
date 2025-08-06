

import React, { useState, useCallback } from 'react';
import { CardContent, TruthOrDarePack } from '../types.ts';
import { DARE_PACKS } from '../constants.ts';
import GameCard from './GameCard.tsx';
import ConsentModal from './ConsentModal.tsx';

const MAX_PASSES = 3;

const TruthOrDareUI: React.FC = () => {
  const [selectedPack, setSelectedPack] = useState<TruthOrDarePack | null>(null);
  const [currentCard, setCurrentCard] = useState<CardContent | null>(null);
  const [passesLeft, setPassesLeft] = useState(MAX_PASSES);
  const [isConsentModalVisible, setConsentModalVisible] = useState(false);

  const [availableTruths, setAvailableTruths] = useState<string[]>([]);
  const [availableDares, setAvailableDares] = useState<string[]>([]);

  const initializeGameForPack = useCallback((pack: TruthOrDarePack) => {
    setPassesLeft(MAX_PASSES);
    setCurrentCard(null);
    setAvailableTruths([...pack.truths]);
    setAvailableDares([...pack.dares]);
  }, []);

  const handleSelectPack = (pack: TruthOrDarePack) => {
    setSelectedPack(pack);
    setConsentModalVisible(true); // Show consent modal before starting
  };

  const handleConsentSuccess = useCallback(() => {
    if (selectedPack) {
      initializeGameForPack(selectedPack);
      setConsentModalVisible(false); // Close modal and start game
    }
  }, [selectedPack, initializeGameForPack]);
  
  const handleConsentDecline = () => {
    setSelectedPack(null); // Go back to pack selection
    setConsentModalVisible(false);
  };

  const getRandomItem = useCallback(<T,>(items: T[], setItems: React.Dispatch<React.SetStateAction<T[]>>): T | null => {
    if (items.length === 0) return null;
    const index = Math.floor(Math.random() * items.length);
    const item = items[index];
    setItems(items.filter((_, i) => i !== index));
    return item;
  }, []);

  const resetGame = useCallback(() => {
    if (selectedPack) {
      initializeGameForPack(selectedPack);
    }
  }, [selectedPack, initializeGameForPack]);

  const drawCard = useCallback((type: 'Truth' | 'Dare') => {
    let text: string | null;
    if (type === 'Truth') {
      text = getRandomItem(availableTruths, setAvailableTruths);
      if(text) setCurrentCard({ type, text });
      else {
        alert("You've explored all the truths in this pack! The game will reset.");
        resetGame();
      }
    } else { // Dare
      text = getRandomItem(availableDares, setAvailableDares);
      if(text) setCurrentCard({ type, text });
      else {
        alert("You've explored all the dares in this pack! The game will reset.");
        resetGame();
      }
    }
  }, [availableTruths, availableDares, getRandomItem, resetGame]);

  const handlePass = useCallback(() => {
    if (passesLeft > 0) {
      setPassesLeft(p => p - 1);
      setCurrentCard(null);
    }
  }, [passesLeft]);

  const handleChangePack = () => {
    setSelectedPack(null);
  }

  // Show consent modal before the game starts
  if (selectedPack && isConsentModalVisible) {
    return (
      <ConsentModal
        onConsent={handleConsentSuccess}
        onDecline={handleConsentDecline}
        packName={selectedPack.name}
      />
    );
  }

  // Pack selection screen
  if (!selectedPack) {
    return (
      <div className="bg-brand-surface/70 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl shadow-black/50 border border-brand-border">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-brand-primary">Intimate Explorations: Truth or Dare</h2>
          <p className="text-brand-text-secondary mt-2">Select a pack to begin your journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DARE_PACKS.map(pack => (
            <div key={pack.id} className="bg-brand-background/50 backdrop-blur-md border border-brand-border rounded-lg p-6 flex flex-col text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-primary/20 hover:border-brand-primary">
              <h3 className="text-xl font-bold text-brand-primary mb-2">{pack.name}</h3>
              <p className="text-brand-text-secondary text-sm flex-grow mb-6">{pack.description}</p>
              <button onClick={() => handleSelectPack(pack)} className="mt-auto w-full bg-brand-primary text-white font-bold py-2 px-6 rounded-full hover:bg-brand-primary-hover transition-colors transform hover:scale-105">
                Play Now
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const GameControls: React.FC = () => (
    <div className="text-center">
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
        <button
          onClick={() => drawCard('Truth')}
          className="bg-brand-accent text-black font-bold py-4 px-10 rounded-full transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-brand-accent/40"
        >
          Draw a Truth
        </button>
        <button
          onClick={() => drawCard('Dare')}
          className="bg-brand-primary text-white font-bold py-4 px-10 rounded-full transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-brand-primary/40 animate-pulse"
        >
          Draw a Dare
        </button>
      </div>
      <p className="text-brand-text-secondary text-sm">
        A playful way to explore intimacy and communication together.
      </p>
    </div>
  );

  // Game screen
  return (
    <div className="bg-brand-surface/70 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl shadow-black/50 border border-brand-border flex flex-col items-center min-h-[500px]">
      <div className="w-full flex justify-between items-start mb-6 gap-4">
        <div>
           <h2 className="text-xl sm:text-2xl font-bold text-brand-primary">{selectedPack.name}</h2>
            <button onClick={handleChangePack} className="text-xs text-brand-text-secondary hover:text-white transition-colors flex items-center gap-1 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              Change Pack
            </button>
        </div>
        <button onClick={resetGame} className="text-xs text-brand-text-secondary hover:text-white transition-colors flex items-center gap-1 p-2 rounded-full hover:bg-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h5M20 20v-5h-5M4 4l16 16" transform="rotate(90 12 12)" /></svg>
          Reset
        </button>
      </div>
     
      <div className="flex-grow flex justify-center items-center w-full">
        {currentCard ? <GameCard card={currentCard} /> : <GameControls />}
      </div>

      <div className="h-12 mt-6 flex items-center justify-center">
        {currentCard && passesLeft > 0 && (
          <button onClick={handlePass} className="bg-white/10 text-brand-text-secondary font-semibold py-2 px-6 rounded-full hover:bg-white/20 transition-colors">
            Pass ({passesLeft} left)
          </button>
        )}
        {!currentCard && (
           <p className="text-brand-text-secondary text-sm">Passes remaining: {passesLeft}</p>
        )}
      </div>
    </div>
  );
};

export default TruthOrDareUI;