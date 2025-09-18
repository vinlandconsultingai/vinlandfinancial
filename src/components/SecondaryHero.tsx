import React, { useState, useEffect } from 'react';

export const SecondaryHero: React.FC = () => {
  const [glowEffect, setGlowEffect] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowEffect(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 md:px-12 lg:px-20 bg-gradient-to-br from-slate-50 to-white">
      {/* Geometric Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Floating Neon Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-40 right-20 w-1 h-1 bg-pink-500 rounded-full animate-ping opacity-40"></div>
      <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-purple-500 rounded-full animate-bounce opacity-30"></div>

      <div className="text-center relative z-10 max-w-6xl mx-auto">
        {/* Neon Border Frame */}
        <div className="relative p-12 md:p-16">
          <div className={`absolute inset-0 border-2 border-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-3xl transition-all duration-1000 ${glowEffect ? 'shadow-2xl shadow-purple-500/20' : 'shadow-lg'}`} style={{
            background: 'linear-gradient(45deg, #FF0080, #8B5CF6, #00FFFF)',
            padding: '2px',
            borderRadius: '24px'
          }}>
            <div className="bg-white rounded-3xl w-full h-full"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            {/* Retro Badge */}
            <div className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-bold tracking-wider rounded-full mb-8 shadow-lg">
              <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
              AUTOMATION SUITE
            </div>

            {/* Main Typography Stack */}
            <div className="mb-12">
              <h2 className="font-bold tracking-tight leading-none mb-4">
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-2 bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                  AUTOMATE
                </div>
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl mb-2 bg-gradient-to-r from-purple-600 via-cyan-600 to-pink-600 bg-clip-text text-transparent">
                  SCALE
                </div>
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl bg-gradient-to-r from-cyan-600 via-pink-600 to-purple-600 bg-clip-text text-transparent relative">
                  DOMINATE
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full"></div>
                </div>
              </h2>
            </div>

            {/* Neon CTA Button */}
            <div className="flex justify-center mb-12">
              <a href="/consultation" className="group relative px-12 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-xl tracking-wider rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 inline-block text-center">
                <span className="relative z-10">JOIN THE FUTURE</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </div>

            {/* Status Messages */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-slate-900/90 backdrop-blur-sm rounded-2xl p-6 font-mono text-sm border border-purple-500/30 shadow-xl">
                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex items-start text-cyan-400">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full mr-3 animate-pulse"></div>
                    <span className="break-words">INITIALIZING_BUSINESS_GROWTH_PROTOCOL...</span>
                  </div>
                  <div className="flex items-start text-pink-400">
                    <div className="w-3 h-3 bg-pink-400 rounded-full mr-3 animate-pulse"></div>
                    <span className="break-words">LOADING_AI_AUTOMATION_MODULES...</span>
                  </div>
                  <div className="flex items-start text-purple-400">
                    <div className="w-3 h-3 bg-purple-400 rounded-full mr-3 animate-pulse"></div>
                    <span className="break-words">CONNECTING_TO_REVENUE_OPTIMIZATION_SYSTEM...</span>
                  </div>
                  <div className="flex items-start text-cyan-400">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full mr-3"></div>
                    <span className="break-words">READY_FOR_DEPLOYMENT ✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Retro Scanlines Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="absolute inset-0" style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139, 92, 246, 0.1) 2px, rgba(139, 92, 246, 0.1) 4px)'
          }}></div>
        </div>
      </div>
    </section>
  );
};