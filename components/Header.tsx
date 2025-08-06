
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 py-4 bg-brand-surface/70 backdrop-blur-md border-b border-brand-border shadow-lg shadow-black/30">
      <div className="container mx-auto flex items-center justify-center">
         <h1 className="relative text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-red-400 to-brand-accent">
          Passion's Xhayl3x
          <span className="absolute -inset-1 block bg-gradient-to-r from-brand-accent via-brand-primary to-brand-accent opacity-20 blur-xl"></span>
        </h1>
      </div>
    </header>
  );
};

export default Header;