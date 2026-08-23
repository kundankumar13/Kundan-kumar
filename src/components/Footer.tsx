import React from 'react';
import { ThemeColor, ThemeMode } from '../types';
import { getThemeConfig } from '../utils/themeStyles';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, Heart, Code2, Sparkles, Terminal } from 'lucide-react';

interface FooterProps {
  themeColor: ThemeColor;
  themeMode: ThemeMode;
}

export const Footer: React.FC<FooterProps> = ({ themeColor, themeMode }) => {
  const themeConfig = getThemeConfig(themeColor);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`relative z-10 border-t transition-colors ${
        themeMode === 'dark'
          ? 'bg-[#020617]/90 border-white/10 text-slate-400'
          : 'bg-slate-50/90 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Brand */}
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                themeMode === 'dark' ? 'bg-white/5 border border-white/10 text-white' : 'bg-white border border-slate-300 text-slate-900'
              }`}
            >
              <span className={`bg-gradient-to-r ${themeConfig.gradientText} bg-clip-text text-transparent`}>
                &lt;K/&gt;
              </span>
            </div>
            <div>
              <div className={`font-bold text-sm ${themeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                {PERSONAL_INFO.name}
              </div>
              <p className="text-xs font-mono text-slate-500">
                BCA 2nd Year • SVU Barrackpore
              </p>
            </div>
          </div>

          {/* Center Copyright & Tech */}
          <div className="text-center text-xs font-mono">
            <p className="flex items-center justify-center gap-1.5 mb-1">
              <span>Engineered with</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>using React, Canvas &amp; Tailwind</span>
            </p>
            <p className="text-slate-500">
              &copy; {new Date().getFullYear()} Kundan Kumar. All rights reserved.
            </p>
          </div>

          {/* Right Back to Top Button */}
          <div>
            <button
              id="btn-back-to-top"
              onClick={scrollToTop}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all hover:scale-105 cursor-pointer ${
                themeMode === 'dark'
                  ? 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 hover:bg-white/10'
                  : 'bg-white border-slate-300 text-slate-700 hover:text-slate-900'
              }`}
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
