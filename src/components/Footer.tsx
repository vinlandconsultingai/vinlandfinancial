import React from 'react';
import { Terminal, Cpu, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-slate-900 border-t border-purple-500/20">
      {/* Neon Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 128, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-20 w-2 h-2 bg-pink-500 rounded-full animate-pulse opacity-40"></div>
      <div className="absolute top-20 right-32 w-1 h-1 bg-cyan-400 rounded-full animate-ping opacity-30"></div>

      <div className="relative z-10 p-12 md:p-16">
        <div className="max-w-7xl mx-auto">
          {/* Terminal Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl mb-6">
              <Terminal className="w-5 h-5 text-white mr-3" />
              <span className="text-white font-bold tracking-wider">SYSTEM STATUS</span>
            </div>
            
            {/* Retro Terminal Display */}
            <div className="max-w-2xl mx-auto bg-black rounded-2xl p-8 border border-purple-500/30 shadow-2xl">
              <div className="font-mono text-sm space-y-3">
                <div className="flex items-center text-green-400">
                  <Cpu className="w-4 h-4 mr-3" />
                  <span>AI_SYSTEMS: OPERATIONAL</span>
                  <div className="ml-auto flex space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-100"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-200"></div>
                  </div>
                </div>
                <div className="flex items-center text-cyan-400">
                  <Zap className="w-4 h-4 mr-3" />
                  <span>AUTOMATION_PROTOCOLS: ACTIVE</span>
                  <div className="ml-auto text-cyan-400">✓</div>
                </div>
                <div className="flex items-center text-pink-400">
                  <Terminal className="w-4 h-4 mr-3" />
                  <span>CUSTOMER_SUPPORT: 24/7_ONLINE</span>
                  <div className="ml-auto text-pink-400">∞</div>
                </div>
                <div className="border-t border-gray-700 pt-3 mt-4">
                  <div className="text-center text-gray-400">
                    <span>END_OF_TRANSMISSION</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="text-center space-y-6">
            <div className="text-lg sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent px-4 whitespace-nowrap">
              VINLAND_FINANCIAL.AI
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-8 font-mono text-xs sm:text-sm px-4">
              <span className="text-purple-300">© 2025 VINLAND_FINANCIAL_AI</span>
              <span className="hidden md:block">•</span>
              <span className="text-pink-300">ALL_RIGHTS_RESERVED</span>
              <span className="hidden md:block">•</span>
              <span className="text-cyan-300">SYSTEM_VERSION: 2.1.4</span>
            </div>

            {/* Neon Divider */}
            <div className="flex justify-center pt-8">
              <div className="w-64 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
            </div>

            <div className="text-xs text-slate-500 font-mono opacity-60">
            </div>
            <div className="text-xs text-purple-400 font-mono opacity-80">
              <span className="block sm:inline">BUILD: 20250103</span>
              <span className="hidden sm:inline"> | </span>
              <span className="block sm:inline">POWERED_BY_ADVANCED_AI_SYSTEMS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};