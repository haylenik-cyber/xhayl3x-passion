
import React, { useState, useCallback } from 'react';
import { CoPilotMode } from './types.ts';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import CoPilotUI from './components/CoPilotUI.tsx';
import TruthOrDareUI from './components/TruthOrDareUI.tsx';
import ScreeningQuestionsUI from './components/ScreeningQuestionsUI.tsx';
import EmergencyStarterUI from './components/EmergencyStarterUI.tsx';
import IcebreakersUI from './components/IcebreakersUI.tsx';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<CoPilotMode>(CoPilotMode.Outreach);

  const renderTabButton = useCallback((mode: CoPilotMode, label: string) => {
    const isActive = activeMode === mode;
    return (
      <button
        onClick={() => setActiveMode(mode)}
        className={`relative px-3 md:px-5 py-2 text-sm font-medium transition-all duration-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/80 transform
          ${isActive 
            ? 'bg-gradient-to-br from-brand-primary to-red-800 text-white shadow-lg shadow-brand-primary/40 scale-105 -translate-y-px' 
            : 'bg-transparent text-brand-text-secondary hover:bg-white/10 hover:text-white hover:-translate-y-px hover:shadow-md hover:shadow-black/20'}`}
      >
        {label}
        {isActive && <span className="absolute inset-0 border-2 border-brand-primary/50 rounded-md animate-pulse" style={{animationDuration: '2s'}}></span>}
      </button>
    );
  }, [activeMode]);

  const renderContent = () => {
    switch (activeMode) {
      case CoPilotMode.Outreach:
        return (
          <CoPilotUI
            mode={CoPilotMode.Outreach}
            title="Craft Your Opening Message"
            description="Input details from a potential connection's profile. Our AI will generate compelling, tailored opening messages to spark interest."
            inputLabel="Paste Profile Details Here"
            goalLabel={null}
            placeholder="e.g., 'We are an adventurous couple in our 30s who love hiking... Their profile says they enjoy board games and whiskey.'"
          />
        );
      case CoPilotMode.Response:
        return (
          <CoPilotUI
            mode={CoPilotMode.Response}
            title="Optimize Your Response"
            description="Received a message? Paste it below, state your goal, and our AI will suggest responses to guide the conversation effectively."
            inputLabel="Paste Received Message Here"
            goalLabel="What is your goal for this conversation?"
            placeholder="e.g., 'Hey, thanks for the message! We liked your profile too.'"
          />
        );
      case CoPilotMode.Boundary:
        return (
          <CoPilotUI
            mode={CoPilotMode.Boundary}
            title="Articulate Your Desires & Boundaries"
            description="Need to express a specific desire or set a clear boundary? Describe it below, and our AI will help you phrase it perfectly."
            inputLabel="Describe Your Desire or Boundary"
            goalLabel={null}
            placeholder="e.g., 'I want to communicate that we are looking for an emotional connection before anything physical.'"
          />
        );
      case CoPilotMode.TruthOrDare:
        return <TruthOrDareUI />;
      case CoPilotMode.ScreeningQuestions:
        return <ScreeningQuestionsUI />;
      case CoPilotMode.Icebreakers:
        return <IcebreakersUI />;
      case CoPilotMode.EmergencyStarter:
        return <EmergencyStarterUI />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        <div className="w-full max-w-5xl">
          <div className="p-2 mb-8 bg-black/20 backdrop-blur-md border border-brand-border rounded-lg shadow-lg flex justify-center flex-wrap gap-2" style={{ transformStyle: 'preserve-3d' }}>
            {renderTabButton(CoPilotMode.Outreach, "Outreach Generator")}
            {renderTabButton(CoPilotMode.Response, "Response Optimizer")}
            {renderTabButton(CoPilotMode.Boundary, "Desire Articulator")}
            {renderTabButton(CoPilotMode.TruthOrDare, "Truth or Dare")}
            {renderTabButton(CoPilotMode.ScreeningQuestions, "Screening Questions")}
            {renderTabButton(CoPilotMode.Icebreakers, "Flirty Icebreakers")}
            {renderTabButton(CoPilotMode.EmergencyStarter, "Emergency Starter")}
          </div>
          
          <div key={activeMode} className="animate-fadeInUp opacity-0" style={{animationDuration: '0.3s'}}>
            {renderContent()}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;