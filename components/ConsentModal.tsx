

import React, { useState } from 'react';

const PartnerButton: React.FC<{ consented: boolean; onClick: () => void; label: string }> = ({ consented, onClick, label }) => (
    <button
      onClick={onClick}
      className={`w-full py-4 text-lg font-bold rounded-lg transition-all duration-300 border-2 ${consented ? 'bg-brand-primary border-transparent text-white shadow-lg shadow-brand-primary/30' : 'bg-white/5 border-brand-border hover:border-brand-primary/70'}`}
    >
      {consented ? 'Consented ✔' : label}
    </button>
);

const ConsentModal: React.FC<{ onConsent: () => void; onDecline: () => void; packName: string; }> = ({ onConsent, onDecline, packName }) => {
  const [partner1, setPartner1] = useState(false);
  const [partner2, setPartner2] = useState(false);

  const handleConsent = () => {
    if (partner1 && partner2) {
      onConsent();
    }
  };

  return (
    <div className="fixed inset-0 bg-brand-background/80 backdrop-blur-md z-50 flex justify-center items-center p-4 animate-fadeInUp" style={{animationDuration: '0.3s'}}>
      <div className="w-full max-w-md bg-brand-surface/90 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-brand-border text-center">
        <h2 className="text-2xl font-bold text-brand-primary mb-2">Mutual Consent Check</h2>
        <p className="text-brand-text-secondary mb-1">You are about to play the</p>
        <p className="text-brand-text-primary font-bold text-lg mb-4">{packName}</p>
        <p className="text-brand-text-secondary mb-6">Before starting, both partners must enthusiastically consent to participate in all potential dares within this pack.</p>
        <div className="space-y-4 mb-6">
          <PartnerButton consented={partner1} onClick={() => setPartner1(!partner1)} label="Partner 1 Consents" />
          <PartnerButton consented={partner2} onClick={() => setPartner2(!partner2)} label="Partner 2 Consents" />
        </div>
        <div className="space-y-3">
            <button
              onClick={handleConsent}
              disabled={!partner1 || !partner2}
              className="w-full bg-gradient-to-r from-brand-primary to-red-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              We Consent, Let's Play!
            </button>
            <button
              onClick={onDecline}
              className="w-full bg-transparent text-brand-text-secondary font-semibold py-2 px-8 rounded-full hover:bg-white/10 transition-colors"
            >
              Go Back
            </button>
        </div>
      </div>
    </div>
  );
};

export default ConsentModal;