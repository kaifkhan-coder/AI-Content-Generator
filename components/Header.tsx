
import React from 'react';
import { SparklesIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center text-center">
          <SparklesIcon className="w-8 h-8 text-cyan-400 mr-3" />
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
            AI Content Generator
          </h1>
        </div>
        <p className="text-center text-slate-400 mt-1 text-sm md:text-base">Your partner in creating amazing content for your business.</p>
      </div>
    </header>
  );
};

export default Header;
