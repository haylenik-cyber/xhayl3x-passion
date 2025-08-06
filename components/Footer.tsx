
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent mt-12 py-6">
      <div className="container mx-auto px-4 text-center">
        <p className="text-xs text-brand-text-secondary/80">
          &copy; {new Date().getFullYear()} Passion's Xhayl3x. All Rights Reserved. For entertainment & guidance purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;