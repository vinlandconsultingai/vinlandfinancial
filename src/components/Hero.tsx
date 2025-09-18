import React, { useState, useEffect } from 'react';
import { SecondaryHero } from './SecondaryHero';

export const Hero: React.FC = () => {
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <main className="min-h-screen flex items-center relative px-6 md:px-12 lg:px-20 pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          {/* Floating Particles */}
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              />
            ))}
          </div>
          
          {/* Gradient Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60 z-5"></div>

        {/* Content */}
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="max-w-5xl">
            {/* Main Headline with Typewriter Effect */}
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-10xl xl:text-12xl font-mono font-bold tracking-tight leading-tight text-white drop-shadow-lg mb-6 md:mb-8">
              <span className="block mb-2 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-2xl">NEVER_MISS_A</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl">
                CUSTOMER_AGAIN
                <span className={`inline-block w-1 h-8 sm:h-12 md:h-16 lg:h-20 xl:h-24 bg-white ml-2 ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`}></span>
              </span>
            </h1>
            
            {/* Sub-headline */}
            <div className="mb-8 md:mb-12 max-w-4xl">
              <p className="text-base sm:text-lg md:text-xl font-mono leading-relaxed drop-shadow-md text-purple-200">
                {'>'} AI-powered customer support, seamless CRM integrations,
              </p>
              <p className="text-base sm:text-lg md:text-xl font-mono leading-relaxed drop-shadow-md text-pink-200">
                {'>'} and automated appointment setting — everything your
              </p>
              <p className="text-base sm:text-lg md:text-xl font-mono leading-relaxed drop-shadow-md text-cyan-200">
                {'>'} business needs to scale effortlessly.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
              <a href="/consultation" className="vintage-btn text-base md:text-lg inline-block text-center">
                GET_STARTED_TODAY →
              </a>
              
              <a href="/consultation" className="vintage-underline text-gray-200 font-mono font-medium text-base md:text-lg hover:text-white transition-colors duration-300 drop-shadow-md">
                SEE_HOW_IT_WORKS
              </a>
            </div>

            {/* Terminal-style Status */}
            <div className="mt-12 md:mt-16 p-4 bg-black/70 backdrop-blur-sm border border-purple-400/30 rounded font-mono text-sm text-gray-200 max-w-md shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <span className="text-cyan-300">SYSTEM_STATUS: ONLINE</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse"></div>
                <span className="text-pink-300">AI_AGENTS: READY</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <SecondaryHero />
    </>
  );
};