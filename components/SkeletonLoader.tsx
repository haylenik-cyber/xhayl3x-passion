import React from 'react';

const SkeletonCard: React.FC = () => (
  <div className="bg-brand-surface/50 p-4 rounded-lg w-full">
    <div className="relative overflow-hidden">
      <div className="h-4 bg-white/10 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-white/10 rounded w-full mb-4"></div>
      <div className="h-4 bg-white/10 rounded w-5/6"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer"></div>
    </div>
  </div>
);

const SkeletonLoader: React.FC = () => {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
