import React from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 lg:p-8 bg-black/80 backdrop-blur-sm border-b border-purple-400/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link 
          to="/" 
          className="text-white font-mono font-bold text-xs sm:text-sm md:text-lg lg:text-xl tracking-wider drop-shadow-lg flex-shrink-0 whitespace-nowrap hover:text-purple-300 transition-colors duration-300 cursor-pointer"
        >
          VINLAND_FINANCIAL.AI
        </Link>
        <a href="/consultation" className="px-2 py-2 sm:px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-mono font-medium text-xs sm:text-sm md:text-base tracking-wider rounded border border-purple-400/30 hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg whitespace-nowrap ml-2 sm:ml-4 inline-block text-center">
          [CALL NOW]
        </a>
      </div>
    </header>
  );
};